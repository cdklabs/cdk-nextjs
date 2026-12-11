import { Stack } from "aws-cdk-lib";
import { CfnVPCBlockPublicAccessExclusion, ISubnet } from "aws-cdk-lib/aws-ec2";
import { IConstruct } from "constructs";

/**
 * Exempts the ALB's subnets from VPC Block Public Access, one bidirectional
 * exclusion per subnet in the ALB's stack (which here also defines the VPC),
 * and makes the ALB wait for them, so the service and CloudFront's VPC origin
 * only come up once traffic can reach it. Each exclusion is named after its
 * subnet, so it keeps its logical ID when subnets are added or removed: a
 * subnet takes one exclusion, and a renamed one is created before its old copy
 * is deleted.
 */
export function excludeFromVpcBlockPublicAccess(
  loadBalancer: IConstruct,
  subnets: ISubnet[],
) {
  for (const subnet of subnets) {
    const exclusion = new CfnVPCBlockPublicAccessExclusion(
      Stack.of(loadBalancer),
      `VpcBlockPublicAccessExclusion-${subnet.node.id}`,
      {
        internetGatewayExclusionMode: "allow-bidirectional",
        subnetId: subnet.subnetId,
      },
    );
    loadBalancer.node.addDependency(exclusion);
  }
}
