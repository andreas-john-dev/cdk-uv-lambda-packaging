#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { OrderSvcStack } from '../lib/order-svc.stack';
import { CustomerSvcStack } from '../lib/customer-svc.stack';

const app = new cdk.App();
new OrderSvcStack(app, 'OrderSvcStack', {});
new CustomerSvcStack(app, 'CustomerSvcStack', {});
