import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import { CustomLambdaFunction } from './custom-constructs/custom-lambda.construct';

export class CustomerSvcStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    new CustomLambdaFunction(this, 'GetCustomer', {
      uvPackageName: 'get-customer',
      uvPackageDir: 'customer-service/get-customer',
      handler: 'get_customer.lambda_function.lambda_handler',
    });
  }
}
