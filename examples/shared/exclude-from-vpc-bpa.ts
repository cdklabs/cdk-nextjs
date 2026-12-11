import { CfnVPCBlockPublicAccessExclusion, IVpc } from "aws-cdk-lib/aws-ec2";
import { IConstruct } from "constructs";

/**
 * Exempts the whole VPC from VPC Block Public Access with one bidirectional
 * exclusion, and makes `dependent` (the ALB) wait for it, so the service and
 * CloudFront's VPC origin only come up once traffic can reach it. One
 * exclusion per VPC keeps the count down (an account gets 50 per Region) and
 * also covers the NAT gateways' subnets. It's a child of the VPC, so its
 * logical ID is stable and it lives in the VPC's stack.
 */
export function excludeFromVpcBlockPublicAccess(
  vpc: IVpc,
  dependent: IConstruct,
) {
  const exclusion = new CfnVPCBlockPublicAccessExclusion(
    vpc,
    "BlockPublicAccessExclusion",
    {
      internetGatewayExclusionMode: "allow-bidirectional",
      vpcId: vpc.vpcId,
    },
  );
  dependent.node.addDependency(exclusion);
}
