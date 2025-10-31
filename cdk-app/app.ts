#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { ProductSpecsApiStack } from './product-specs-api-stack';

const app = new cdk.App();
new ProductSpecsApiStack(app, 'ProductSpecsApiStack103020252331', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
});
