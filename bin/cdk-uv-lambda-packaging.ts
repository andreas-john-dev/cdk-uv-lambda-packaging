#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { OrderSvcStack } from '../lib/order-svc.stack';

const app = new cdk.App();
new OrderSvcStack(app, 'OrderSvcStack', {});
