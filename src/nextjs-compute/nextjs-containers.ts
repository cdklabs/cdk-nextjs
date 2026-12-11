import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join as joinPath } from "node:path";
import { CfnOutput, CfnResource, Duration, Stack, Token } from "aws-cdk-lib";
import {
  CfnVPCBlockPublicAccessExclusion,
  GatewayVpcEndpointAwsService,
  ISubnet,
  Subnet,
} from "aws-cdk-lib/aws-ec2";
import { DockerImageAsset } from "aws-cdk-lib/aws-ecr-assets";
import {
  AwsLogDriverMode,
  Cluster,
  ContainerImage,
  ContainerInsights,
  CpuArchitecture,
  HealthCheck,
  ICluster,
  LogDrivers,
} from "aws-cdk-lib/aws-ecs";
import {
  ApplicationLoadBalancedFargateService,
  ApplicationLoadBalancedFargateServiceProps,
} from "aws-cdk-lib/aws-ecs-patterns";
import {
  ApplicationProtocolVersion,
  CfnLoadBalancer,
  IApplicationLoadBalancer,
} from "aws-cdk-lib/aws-elasticloadbalancingv2";
import { Architecture } from "aws-cdk-lib/aws-lambda";
import { CfnElement } from "aws-cdk-lib/core";
import { Construct } from "constructs";
import {
  grantRuntimeAccess,
  NextjsComputeBaseProps,
  runtimeEnvironment,
} from "./nextjs-compute-base-props";
import { LOG_PREFIX, NextjsType } from "../constants";
import { OptionalApplicationLoadBalancedTaskImageOptions } from "../generated-structs/OptionalApplicationLoadBalancedTaskImageOptions";
import { OptionalClusterProps } from "../generated-structs/OptionalClusterProps";
import { OptionalDockerImageAssetProps } from "../generated-structs/OptionalDockerImageAssetProps";
import {
  dockerfileAction,
  GENERATED_DOCKERFILE_HEADER,
} from "../utils/dockerfile";
import { getLambdaArchitecture } from "../utils/get-architecture";

export interface NextjsContainersOverrides {
  readonly ecsClusterProps?: OptionalClusterProps;
  readonly albFargateServiceProps?: ApplicationLoadBalancedFargateServiceProps;
  readonly taskImageOptions?: OptionalApplicationLoadBalancedTaskImageOptions;
  readonly dockerImageAssetProps?: OptionalDockerImageAssetProps;
}

export interface NextjsContainersProps extends NextjsComputeBaseProps {
  /**
   * Bring your own Application Load Balancer. When provided, it is passed
   * directly to `ApplicationLoadBalancedFargateService`. If the ALB already
   * has a listener on port 80, call `removeAutoCreatedListener()` after
   * construction to avoid deployment failures.
   */
  readonly alb?: IApplicationLoadBalancer;
  /**
   * Directory where the Next.js application is located: the Docker build
   * context, holding the `.next` directory and other build artifacts.
   */
  readonly buildDirectory: string;
  /**
   * Bring your own ECS cluster. When provided, cdk-nextjs will skip creating
   * a new cluster and VPC gateway endpoints. The cluster is passed directly
   * to `ApplicationLoadBalancedFargateService`.
   */
  readonly ecsCluster?: ICluster;
  /**
   * Exempt the Application Load Balancer's subnets from VPC Block Public
   * Access with a bidirectional exclusion for each, which the ALB waits for.
   * `NextjsGlobalContainersProps` and `NextjsRegionalContainersProps` cover
   * what each pattern still leaves to you.
   * @default false
   */
  readonly excludeFromVpcBlockPublicAccess?: boolean;
  /**
   * Path to an API Route Handler that returns HTTP 200, used by the ALB target
   * group and the ECS container health check. Both hit the app directly, so this
   * is the path including the app's `basePath` — the root constructs prefix their
   * own `healthCheckPath` prop with it.
   * @example "/api/health"
   */
  readonly healthCheckPath: string;
  readonly overrides?: NextjsContainersOverrides;
  readonly relativeEntrypointPath: string;
  /**
   * From the deployment root to the Next.js project dir, POSIX, `""` at the repo
   * root.
   * @see NextjsBuild.relativeProjectDir
   */
  readonly relativeProjectDir: string;
}

/**
 * Next.js load balanced via Application Load Balancer with containers via AWS
 * Fargate.
 */
export class NextjsContainers extends Construct {
  albFargateService: ApplicationLoadBalancedFargateService;
  ecsCluster: ICluster;
  url: string;
  dockerImageAsset: DockerImageAsset;

  private props: NextjsContainersProps;

  constructor(scope: Construct, id: string, props: NextjsContainersProps) {
    super(scope, id);
    this.props = props;

    // Always create Docker image asset from local build output
    this.dockerImageAsset = this.createDockerImageAsset();
    if (props.ecsCluster) {
      this.ecsCluster = props.ecsCluster;
    } else {
      this.ecsCluster = this.createEcsCluster();
      if (!props.overrides?.ecsClusterProps?.vpc) {
        this.addVpcGatewayEndpoints();
      }
    }
    this.albFargateService = this.createAlbFargateSevice();
    if (props.excludeFromVpcBlockPublicAccess) {
      this.excludeAlbSubnetsFromVpcBlockPublicAccess();
    }
    this.configureHealthCheck();
    this.url = this.getUrl();
  }

  private createEcsCluster(): Cluster {
    return new Cluster(this, "EcsCluster", {
      enableFargateCapacityProviders: true,
      containerInsightsV2: ContainerInsights.ENABLED,
      ...this.props.overrides?.ecsClusterProps,
    });
  }

  /**
   * Add Gateway VPC endpoints for S3 and DynamoDB if user didn't provide a VPC.
   * Gateway endpoints are free and improve performance by keeping traffic within AWS network.
   */
  private addVpcGatewayEndpoints(): void {
    this.ecsCluster.vpc.addGatewayEndpoint("S3GatewayEndpoint", {
      service: GatewayVpcEndpointAwsService.S3,
    });
    this.ecsCluster.vpc.addGatewayEndpoint("DynamoDbGatewayEndpoint", {
      service: GatewayVpcEndpointAwsService.DYNAMODB,
    });
  }

  private createDockerImageAsset(): DockerImageAsset {
    // Build context is the buildDirectory (where the Next.js app is located)
    const buildContext = this.props.buildDirectory;
    const dockerfileName = this.getDockerfileName();

    this.copyDockerfileToContext(buildContext, dockerfileName);

    return new DockerImageAsset(this, "DockerImageAsset", {
      directory: buildContext,
      file: dockerfileName,
      exclude: ["cdk.out"], // for common case where cdk deploy is run in same directory as nextjs app
      ...this.props.overrides?.dockerImageAssetProps,
      // After the overrides spread, so a user's `buildArgs` adds to the
      // required ones instead of replacing them.
      buildArgs: {
        // Where the regional image puts `.next/static` and `public` (the global
        // one serves them from S3): the staged tree is keyed by
        // repo-root-relative path, so in a monorepo the project dir is not the
        // image's WORKDIR. "." keeps the `COPY` destinations valid when the app
        // is at the repo root.
        ...(this.props.nextjsType === NextjsType.GLOBAL_CONTAINERS
          ? {}
          : { RELATIVE_PROJECT_DIR: this.props.relativeProjectDir || "." }),
        ...this.props.overrides?.dockerImageAssetProps?.buildArgs,
      },
    });
  }

  private getDockerfileName(): string {
    // Use the appropriate Dockerfile based on deployment type
    return this.props.nextjsType === NextjsType.GLOBAL_CONTAINERS
      ? "global-containers.Dockerfile"
      : "regional-containers.Dockerfile";
  }

  private copyDockerfileToContext(
    buildContext: string,
    dockerfileName: string,
  ): void {
    const targetDockerfile = joinPath(buildContext, dockerfileName);
    const existing = existsSync(targetDockerfile)
      ? readFileSync(targetDockerfile, "utf-8")
      : undefined;

    const action = dockerfileAction(existing, () => {
      const sourceDockerfile = joinPath(
        __dirname,
        "..",
        "nextjs-build",
        dockerfileName,
      );
      if (!existsSync(sourceDockerfile)) {
        throw new Error(
          `Source Dockerfile not found: ${sourceDockerfile}. Ensure the cdk-nextjs package is properly built.`,
        );
      }
      return readFileSync(sourceDockerfile, "utf-8");
    });

    if (action.kind === "keep") {
      console.log(`${LOG_PREFIX} Using existing Dockerfile: ${dockerfileName}`);
      return;
    }
    if (action.kind === "unchanged") {
      return;
    }
    if (action.kind === "replace") {
      const backup = `${targetDockerfile}.bak`;
      copyFileSync(targetDockerfile, backup);
      console.warn(
        `${LOG_PREFIX} Replaced the generated ${dockerfileName} with this version's; ` +
          `the previous one is saved as ${backup}. To keep your own Dockerfile, ` +
          `delete its "${GENERATED_DOCKERFILE_HEADER}" first line and cdk-nextjs will leave it alone.`,
      );
    }
    writeFileSync(targetDockerfile, action.content);
    console.log(`${LOG_PREFIX} Created ${targetDockerfile}.`);
  }

  private createAlbFargateSevice(): ApplicationLoadBalancedFargateService {
    // The same architecture `NextjsBuild` stages the deployment root's native
    // dependencies for: Docker builds the image natively, so it can only be
    // the synth machine's.
    const cpuArchitecture =
      getLambdaArchitecture().name === Architecture.ARM_64.name
        ? CpuArchitecture.ARM64
        : CpuArchitecture.X86_64;
    const albFargateService = new ApplicationLoadBalancedFargateService(
      this,
      "AlbFargateService",
      {
        circuitBreaker: { rollback: true, enable: true },
        cluster: this.ecsCluster,
        cpu: 1024,
        healthCheckGracePeriod: Duration.seconds(10),
        maxHealthyPercent: 200,
        memoryLimitMiB: 2048,
        minHealthyPercent: 100, // maintain service availability during deployment
        /*
          This protocol version is for the target group (Fargate), not the ALB
          Listener. From docs, "Application Load Balancers provide native support
          for HTTP/2 with HTTPS listeners". See https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-listeners.html
          Next.js default server does not support HTTP/2 as it's recommended
          to proxy your Next.js server which we're doing with ALB.
          Also note, CloudFront only supports HTTP/1.1 origins.
          https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/RequestAndResponseBehaviorCustomOrigin.html#RequestCustomHTTPVersion
        */
        protocolVersion: ApplicationProtocolVersion.HTTP1,
        // if NextjsType.GLOBAL_CONTAINERS then we use VPC Origin Access which allows putting ALB in private subnet
        publicLoadBalancer:
          this.props.nextjsType === NextjsType.REGIONAL_CONTAINERS,
        runtimePlatform: {
          cpuArchitecture,
        },
        taskImageOptions: {
          command: ["node", this.props.relativeEntrypointPath],
          containerName: "nextjs",
          containerPort: 3000,
          image: ContainerImage.fromDockerImageAsset(this.dockerImageAsset),
          logDriver: LogDrivers.awsLogs({
            streamPrefix: "nextjs",
            mode: AwsLogDriverMode.NON_BLOCKING,
          }),
          ...this.props.overrides?.taskImageOptions,
          environment: {
            ...runtimeEnvironment(this.props),
            // Merge with user-provided environment variables (user values take precedence)
            ...this.props.overrides?.taskImageOptions?.environment,
          },
        },
        ...this.props.overrides?.albFargateServiceProps,
        ...(this.props.alb ? { loadBalancer: this.props.alb } : {}),
      },
    );
    // required or health checks fail
    albFargateService.taskDefinition.defaultContainer?.addEnvironment(
      "HOSTNAME",
      "0.0.0.0",
    );

    grantRuntimeAccess(this.props, albFargateService.taskDefinition.taskRole);

    // speed up deployments by shortening deregistration delay
    // https://docs.aws.amazon.com/AmazonECS/latest/bestpracticesguide/load-balancer-connection-draining.html
    // TODO: document that this should be increased if long lived connections are expected
    albFargateService.targetGroup.setAttribute(
      "deregistration_delay.timeout_seconds",
      "30",
    );
    // Only configure ALB attributes when we own the ALB.
    // If user provided their own, they're responsible for its configuration.
    if (
      !this.props.alb &&
      !this.props.overrides?.albFargateServiceProps?.loadBalancer
    ) {
      // best practice to enable cross zone load balancing
      // @see https://docs.aws.amazon.com/elasticloadbalancing/latest/application/disable-cross-zone.html
      albFargateService.loadBalancer.setAttribute(
        "load_balancing.cross_zone.enabled",
        "true",
      );
    }
    return albFargateService;
  }
  /**
   * One bidirectional VPC Block Public Access exclusion per subnet of the ALB,
   * read off the synthesized load balancer so subnets picked through overrides
   * are the ones excluded. For Global, the internal ALB's subnets are by
   * default the private ones the tasks run in, so those are excluded too;
   * they have no route to the internet gateway (in a VPC with only public
   * subnets, the ALB and its exclusions are in those). Each exclusion is named after
   * its subnet, so it keeps its logical ID when the ALB's subnets change: a
   * subnet takes one exclusion, and an exclusion whose logical ID changed
   * would be created before its old copy is deleted. The ALB depends on the
   * exclusions, so the service and CloudFront's VPC origin, which wait for the
   * ALB, only come up once traffic can reach it.
   */
  private excludeAlbSubnetsFromVpcBlockPublicAccess(): void {
    const remedy =
      "Exclude its subnets yourself with CfnVPCBlockPublicAccessExclusion, and leave the prop unset.";
    if (
      this.props.alb ||
      this.props.overrides?.albFargateServiceProps?.loadBalancer
    ) {
      throw new Error(
        `excludeFromVpcBlockPublicAccess can't find the subnets of an Application Load Balancer you bring. ${remedy}`,
      );
    }
    const { loadBalancer } = this.albFargateService;
    const { subnets } = loadBalancer.node.defaultChild as CfnLoadBalancer;
    if (!subnets || Token.isUnresolved(subnets)) {
      throw new Error(
        `excludeFromVpcBlockPublicAccess needs the Application Load Balancer's subnets at synth time. ${remedy}`,
      );
    }
    const { vpc } = this.albFargateService.cluster;
    const vpcSubnets = [
      ...vpc.publicSubnets,
      ...vpc.privateSubnets,
      ...vpc.isolatedSubnets,
    ];
    const keys = new Set<string>();
    for (const subnetId of subnets) {
      const subnet = vpcSubnets.find((s) => s.subnetId === subnetId);
      if (!subnet) {
        throw new Error(
          `excludeFromVpcBlockPublicAccess can't find the Application Load Balancer's subnet ${subnetId} in its VPC. ${remedy}`,
        );
      }
      const key = exclusionKey(subnet);
      if (key === undefined) {
        throw new Error(
          `excludeFromVpcBlockPublicAccess needs the Availability Zone or ID of the imported subnet ${subnet.node.path} at synth time. ${remedy}`,
        );
      }
      if (keys.has(key)) {
        throw new Error(
          `excludeFromVpcBlockPublicAccess names more than one of the Application Load Balancer's subnets ${key}, so it can't tell their exclusions apart. ${remedy}`,
        );
      }
      keys.add(key);
      const exclusion = new CfnVPCBlockPublicAccessExclusion(
        this,
        `VpcBlockPublicAccessExclusion-${key}`,
        { internetGatewayExclusionMode: "allow-bidirectional", subnetId },
      );
      loadBalancer.node.addDependency(exclusion);
    }
  }
  /**
   * Configure health checks for containers at ALB and ECS level. This ensures
   * unhealthy containers are removed. Both of these health checks can be
   * overwritten by user by accessing `albFargateService` property, so no need
   * for `overrides`.
   */
  private configureHealthCheck() {
    // speed up deployments by shortening health checks
    // see https://docs.aws.amazon.com/AmazonECS/latest/bestpracticesguide/load-balancer-healthcheck.html
    this.albFargateService.targetGroup.configureHealthCheck({
      path: this.props.healthCheckPath,
      healthyThresholdCount: 2,
      interval: Duration.seconds(10), // too frequent? but enables faster rollback...
      timeout: Duration.seconds(5), // must be less than interval
    });
    const healthCheck: HealthCheck = {
      command: [
        "CMD-SHELL",
        // curl isn't available in alpine linux
        `wget --quiet --tries=1 --spider http://localhost:3000${this.props.healthCheckPath} || exit 1`,
      ],
    };
    const defaultContainer =
      this.albFargateService.taskDefinition.defaultContainer;
    if (defaultContainer) {
      // @ts-expect-error must use internal "props" attribute b/c no other way to add health check
      defaultContainer.props.healthCheck = healthCheck;
    }
  }
  private getUrl(): string {
    const protocol = this.albFargateService.certificate ? "https" : "http";
    // we check top-level alb and overrides first b/c if using imported
    // loadBalancer then you cannot access `albFargateService.loadBalancer`,
    // you must access via passed in `loadBalancer` which
    // `ApplicationLoadBalancedFargateService` accepts as props
    const dnsName =
      this.props.alb?.loadBalancerDnsName ??
      this.props.overrides?.albFargateServiceProps?.loadBalancer
        ?.loadBalancerDnsName ??
      this.albFargateService.loadBalancer.loadBalancerDnsName;
    return `${protocol}://${dnsName}`;
  }

  /**
   * Remove the HTTP listener that `ApplicationLoadBalancedFargateService`
   * always creates. Call this when you bring your own ALB that already has a
   * listener on the same port (typically port 80) to avoid a
   * "listener already exists on this port" deployment failure.
   *
   * This method:
   * 1. Removes the L1 `CfnListener` resource (keeps the L2 node so the
   *    target group child is preserved).
   * 2. Removes the associated security-group ingress rule for port 80.
   * 3. Rebuilds the ECS service `DependsOn` without the deleted listener.
   * 4. Removes `CfnOutput` resources auto-created by the ecs-patterns construct.
   */
  removeAutoCreatedListener(): void {
    const listener = this.albFargateService.listener;
    const cfnListener = listener.node.defaultChild;
    if (!(cfnListener instanceof CfnResource)) return;

    // 1. Remove only the CfnListener L1 resource, not the L2 construct.
    //    The target group (a sibling child of the listener node) stays.
    listener.node.tryRemoveChild(cfnListener.node.id);

    // 2. Remove the SG ingress rule the listener auto-creates for port 80.
    const albSgNode = this.node
      .findAll()
      .find(
        (c) =>
          c instanceof CfnResource &&
          c.cfnResourceType === "AWS::EC2::SecurityGroupIngress" &&
          c.node.path.includes("from 0.0.0.0/0:80"),
      );
    if (albSgNode) {
      albSgNode.node.scope?.node.tryRemoveChild(albSgNode.node.id);
    }

    // 3. Rebuild the ECS service DependsOn without the deleted listener.
    //    CDK generates DependsOn during _toCloudFormation(). addOverride
    //    runs after that and replaces the generated value.
    const cfnService = this.albFargateService.service.node.defaultChild;
    const cfnTargetGroup = this.albFargateService.targetGroup.node.defaultChild;
    const taskDef = this.albFargateService.taskDefinition;
    const taskRole = taskDef.taskRole.node.defaultChild;
    const taskRolePolicy =
      taskDef.taskRole.node.tryFindChild("DefaultPolicy")?.node.defaultChild;

    if (cfnService instanceof CfnResource) {
      const stack = Stack.of(this);
      const keepDeps = [cfnTargetGroup, taskRole, taskRolePolicy]
        .filter((d): d is CfnElement => d instanceof CfnElement)
        .map((d) => stack.getLogicalId(d));

      // Also keep any listener rules (e.g. path-based routing rules)
      for (const child of stack.node.findAll()) {
        if (
          child instanceof CfnResource &&
          child.cfnResourceType === "AWS::ElasticLoadBalancingV2::ListenerRule"
        ) {
          keepDeps.push(stack.getLogicalId(child));
        }
      }
      cfnService.addOverride("DependsOn", keepDeps);
    }

    // 4. Remove CfnOutput resources auto-created by ApplicationLoadBalancedFargateService
    for (const child of this.node.findAll()) {
      if (child instanceof CfnOutput) {
        child.node.scope?.node.tryRemoveChild(child.node.id);
      }
    }
  }
}

/**
 * What names a subnet for as long as it exists, whether or not the stack has
 * an `env`, or the stack moves. A subnet this app defines goes by its path
 * within its stack, which names its own CloudFormation resource. An imported or looked-up subnet's
 * construct ID is only its position in the list, so it goes by its ID, which
 * never changes, else its Availability Zone (an ALB has one subnet per zone);
 * with neither known at synth time, there's nothing stable to name it by.
 */
function exclusionKey(subnet: ISubnet): string | undefined {
  if (Subnet.isVpcSubnet(subnet)) {
    // Its path within its stack, as its own logical ID is made from, so moving
    // the stack into a Stage or renaming its construct leaves it as it is.
    const { scopes } = subnet.node;
    const stack = Stack.of(subnet);
    return scopes
      .slice(scopes.indexOf(stack) + 1)
      .map((scope) => scope.node.id)
      .join("-");
  }
  if (!Token.isUnresolved(subnet.subnetId)) {
    return subnet.subnetId;
  }
  let availabilityZone: string | undefined;
  try {
    availabilityZone = subnet.availabilityZone;
  } catch {
    // An imported subnet given no zone throws on reading it.
  }
  if (availabilityZone && !Token.isUnresolved(availabilityZone)) {
    return availabilityZone;
  }
  return undefined;
}
