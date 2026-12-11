import { ICluster } from "aws-cdk-lib/aws-ecs";
import { IApplicationLoadBalancer } from "aws-cdk-lib/aws-elasticloadbalancingv2";
import { Construct } from "constructs";
import { NextjsType } from "../constants";
import {
  NextjsBaseConstructOverrides,
  NextjsBaseOverrides,
  NextjsBaseConstruct,
  NextjsBaseProps,
} from "./nextjs-base-construct";
import { OptionalNextjsContainersProps } from "../generated-structs/OptionalNextjsContainersProps";
import {
  NextjsContainers,
  NextjsContainersOverrides,
} from "../nextjs-compute/nextjs-containers";
import { NextjsPostDeploy } from "../nextjs-post-deploy";
import { joinPath } from "../utils/base-path";

export interface NextjsRegionalContainersConstructOverrides extends NextjsBaseConstructOverrides {
  readonly nextjsContainerProps?: OptionalNextjsContainersProps;
}

/**
 * Overrides for `NextjsRegionalContainers`. Overrides are lower level than
 * props and are passed directly to CDK Constructs giving you more control. It's
 * recommended to use caution and review source code so you know how they're used.
 */
export interface NextjsRegionalContainersOverrides extends NextjsBaseOverrides {
  readonly nextjsRegionalContainers?: NextjsRegionalContainersConstructOverrides;
  readonly nextjsContainers?: NextjsContainersOverrides;
}

export interface NextjsRegionalContainersProps extends NextjsBaseProps {
  /**
   * Bring your own Application Load Balancer. When provided, it is passed
   * directly to `ApplicationLoadBalancedFargateService`. If the ALB already
   * has a listener on port 80, call `removeAutoCreatedListener()` after
   * construction to avoid deployment failures.
   */
  readonly alb?: IApplicationLoadBalancer;
  /**
   * Bring your own ECS cluster. When provided, cdk-nextjs will skip creating
   * a new cluster and VPC gateway endpoints.
   */
  readonly ecsCluster?: ICluster;
  /**
   * Exempt the Application Load Balancer's subnets from [VPC Block Public
   * Access](https://docs.aws.amazon.com/vpc/latest/userguide/security-vpc-bpa.html)
   * (VPC BPA), with a bidirectional exclusion for each. VPC BPA blocks
   * internet traffic to the internet-facing ALB, so turn this on when it's
   * on, or about to be, in the Region you deploy to.
   *
   * An exclusion covers the whole subnet: everything in the ALB's public
   * subnets, not just the ALB, is reachable through the internet gateway
   * again, behind only its security group. Mind that with a VPC you bring
   * (`vpc` or `ecsCluster`) that keeps other resources there, such as a
   * bastion. In the VPC cdk-nextjs creates, the NAT gateways sit in these same
   * public subnets, so the tasks keep outbound access in bidirectional mode
   * too; if yours sit elsewhere, exclude their subnets yourself.
   *
   * A subnet takes one exclusion, and only the account that owns it can make
   * one. If another stack already excludes these subnets (say, a second app in
   * the same VPC), or they're shared to this account through AWS RAM, the
   * deploy fails: leave this unset and exclude them once, where the VPC is
   * defined, or from the owner account. It fails too where an AWS
   * Organizations declarative policy disallows exclusions. Each exclusion counts against the
   * account's quota of 50 per Region, one per Availability Zone the ALB is
   * in. Not supported with an ALB you bring (`alb`): exclude its subnets
   * yourself.
   * @default false
   */
  readonly excludeFromVpcBlockPublicAccess?: boolean;
  /**
   * Path to API Route Handler that returns HTTP 200 to ensure compute health.
   * Used by the ALB target group and the ECS container health check, both of
   * which have to be able to tell a running task from a wedged one.
   *
   * Give the path as your app routes it, without your app's `basePath` —
   * cdk-nextjs adds that prefix, since both checks hit the app directly.
   * @example "/api/health"
   * @example
   * // api/health/route.ts
   * import { NextResponse } from "next/server";
   *
   * export function GET() {
   *   return NextResponse.json("");
   * }
   */
  readonly healthCheckPath: string;
  /**
   * Override props of any construct.
   */
  readonly overrides?: NextjsRegionalContainersOverrides;
}

/**
 * Deploy Next.js load balanced with containers. Uses [Application Load
 * Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html)
 * for load balancing and [AWS Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html)
 * for containers.
 */
export class NextjsRegionalContainers extends NextjsBaseConstruct {
  nextjsContainers: NextjsContainers;
  nextjsPostDeploy: NextjsPostDeploy;
  /**
   * The ALB forwards every path to the container unchanged, so the app only
   * answers under its own `basePath`. `resolvedBasePath` is deliberately not
   * used here: for this `NextjsType` it only namespaces the S3 bucket and has no
   * routing meaning, whereas the app's own `basePath` is what the container
   * serves from.
   */
  get url(): string {
    return joinPath(
      this.nextjsContainers.url,
      this.nextjsBuild.nextConfigBasePath,
    );
  }

  private props: NextjsRegionalContainersProps;

  constructor(
    scope: Construct,
    id: string,
    props: NextjsRegionalContainersProps,
  ) {
    super(scope, id, props, NextjsType.REGIONAL_CONTAINERS);
    this.props = props;

    this.nextjsContainers = this.createNextjsLoadBalancedContainers();
    this.nextjsPostDeploy = this.createNextjsPostDeploy();
    this.waitForCacheSeed(this.nextjsContainers.albFargateService.service);
    // Old tasks still need their cache while the ECS service is rolling out.
    this.nextjsPostDeploy.customResource.node.addDependency(
      this.nextjsContainers.albFargateService.service,
    );
  }

  private createNextjsLoadBalancedContainers(): NextjsContainers {
    // Create containers with local build output
    return new NextjsContainers(this, "NextjsContainers", {
      ...this.computeBaseProps(),
      alb: this.props.alb,
      buildDirectory: this.props.buildDirectory,
      ecsCluster: this.props.ecsCluster,
      excludeFromVpcBlockPublicAccess:
        this.props.excludeFromVpcBlockPublicAccess,
      healthCheckPath: this.resolvedHealthCheckPath(this.props.healthCheckPath),
      relativeEntrypointPath: this.nextjsBuild.relativePathToEntrypoint,
      relativeProjectDir: this.nextjsBuild.relativeProjectDir,
      overrides: {
        ...this.props.overrides?.nextjsContainers,
        ecsClusterProps: {
          ...this.props.overrides?.nextjsContainers?.ecsClusterProps,
          // Conditional for the same reason as the Functions' `vpc`: assigned
          // unconditionally, an unset `vpc` prop would erase the override's.
          ...(this.baseProps.vpc ? { vpc: this.baseProps.vpc } : {}),
        },
      },
      ...this.props.overrides?.nextjsRegionalContainers?.nextjsContainerProps,
    });
  }
}
