import {
  Aspects,
  CfnOutput,
  Duration,
  RemovalPolicy,
  Stack,
  StackProps,
} from "aws-cdk-lib";
import { Construct } from "constructs";
import { NextjsGlobalContainers } from "cdk-nextjs";
import { App } from "aws-cdk-lib";
import { AwsSolutionsChecks, NagSuppressions } from "cdk-nag";
import {
  suppressCommonNags,
  suppressGlobalNags,
  suppressContainerNags,
} from "../shared/suppress-nags";
import { Bucket, ObjectOwnership } from "aws-cdk-lib/aws-s3";
import { FlowLogDestination } from "aws-cdk-lib/aws-ec2";
import { excludeFromVpcBlockPublicAccess } from "../shared/exclude-from-vpc-bpa";
import { getStackName } from "../shared/get-stack-name";
import { join } from "node:path";

const app = new App();

export class GlobalContainersStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);
    const logsBucket = this.#getLogsBucket();
    const nextjs = new NextjsGlobalContainers(this, "Nextjs", {
      healthCheckPath: "/api/health",
      buildDirectory: join(import.meta.dirname, "..", "app-playground"),
      overrides: {
        nextjsContainers: {
          taskImageOptions: {
            environment: {
              DEBUG: "cdk-nextjs:*",
            },
          },
        },
        nextjsDistribution: {
          distributionProps: {
            logBucket: logsBucket,
            logFilePrefix: "cloudfront-logs",
          },
        },
      },
    });

    // CloudFront keeps reaching the internal ALB, in the private subnets, when
    // VPC Block Public Access is on. This assumes the account's BPA is
    // ingress-only: if it's bidirectional, the NAT gateway's public subnets
    // also need an `allow-egress` exclusion.
    excludeFromVpcBlockPublicAccess(
      nextjs.nextjsContainers.albFargateService.loadBalancer,
      nextjs.nextjsContainers.ecsCluster.vpc.privateSubnets,
    );
    nextjs.nextjsContainers.ecsCluster.vpc.addFlowLog("s3FlowLogs", {
      destination: FlowLogDestination.toS3(logsBucket, "vpc-addtl-flow-logs"),
    });
    new CfnOutput(this, "CdkNextjsUrl", {
      value: nextjs.url,
      key: "CdkNextjsUrl",
    });
    // workaround: https://github.com/aws/aws-cdk/issues/18985#issue-1139679112
    nextjs.nextjsContainers.ecsCluster.vpc.node
      .findChild("s3FlowLogs")
      .node.findChild("FlowLog")
      .node.addDependency(logsBucket);
    nextjs.nextjsContainers.albFargateService.loadBalancer.logAccessLogs(
      logsBucket,
      "alb-logs",
    );
  }

  #getLogsBucket() {
    const bucket = new Bucket(this, "LogsBucket", {
      enforceSSL: true,
      lifecycleRules: [
        {
          expiration: Duration.days(30),
        },
      ],
      objectOwnership: ObjectOwnership.OBJECT_WRITER, // required for CloudFront to write logs
      // auto delete and destroy on removal only for example, remove these for prod!
      autoDeleteObjects: true,
      removalPolicy: RemovalPolicy.DESTROY,
    });
    NagSuppressions.addResourceSuppressions(bucket, [
      {
        id: "AwsSolutions-S1",
        reason: "Logs bucket doesn't need server access logs",
      },
    ]);
    return bucket;
  }
}

const stack = new GlobalContainersStack(app, getStackName("glbl-cntnrs"), {
  env: {
    account: process.env["CDK_DEFAULT_ACCOUNT"],
    region: process.env["CDK_DEFAULT_REGION"],
  },
});

suppressCommonNags(stack);
suppressGlobalNags(stack);
suppressContainerNags(stack);

Aspects.of(app).add(new AwsSolutionsChecks({ verbose: true }));
