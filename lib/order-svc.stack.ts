import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import { CustomLambdaFunction } from './custom-constructs/custom-lambda.construct';

export class OrderSvcStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    new CustomLambdaFunction(this, 'CreateOrder', {
      uvPackageName: 'create-order',
      uvPackageDir: 'order-service/create-order',
      handler: 'create_order.lambda_function.lambda_handler',
    });
  }
}
