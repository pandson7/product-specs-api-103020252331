import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';
import * as path from 'path';

export class ProductSpecsApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table
    const table = new dynamodb.Table(this, 'ProductSpecsTable103020252331', {
      tableName: 'ProductSpecifications103020252331',
      partitionKey: { name: 'productId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Enable auto scaling
    table.autoScaleReadCapacity({
      minCapacity: 1,
      maxCapacity: 10,
    });

    table.autoScaleWriteCapacity({
      minCapacity: 1,
      maxCapacity: 10,
    });

    // Global Secondary Indexes
    table.addGlobalSecondaryIndex({
      indexName: 'CategoryIndex',
      partitionKey: { name: 'category', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'productId', type: dynamodb.AttributeType.STRING },
      readCapacity: 5,
      writeCapacity: 5,
    });

    table.addGlobalSecondaryIndex({
      indexName: 'BrandIndex',
      partitionKey: { name: 'brand', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'productId', type: dynamodb.AttributeType.STRING },
      readCapacity: 5,
      writeCapacity: 5,
    });

    // Lambda Functions
    const getProductsFunction = new lambda.Function(this, 'GetProductsFunction103020252331', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'get-products.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../src/lambda')),
      environment: {
        TABLE_NAME: table.tableName,
      },
      timeout: cdk.Duration.seconds(30),
    });

    const getProductByIdFunction = new lambda.Function(this, 'GetProductByIdFunction103020252331', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'get-product-by-id.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../src/lambda')),
      environment: {
        TABLE_NAME: table.tableName,
      },
      timeout: cdk.Duration.seconds(30),
    });

    const seedDataFunction = new lambda.Function(this, 'SeedDataFunction103020252331', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'seed-data.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../src/lambda')),
      environment: {
        TABLE_NAME: table.tableName,
      },
      timeout: cdk.Duration.seconds(60),
    });

    // Grant permissions
    table.grantReadData(getProductsFunction);
    table.grantReadData(getProductByIdFunction);
    table.grantWriteData(seedDataFunction);

    // API Gateway
    const api = new apigateway.RestApi(this, 'ProductSpecsApi103020252331', {
      restApiName: 'Product Specifications API',
      description: 'API for accessing product specifications',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
      },
    });

    const products = api.root.addResource('products');
    products.addMethod('GET', new apigateway.LambdaIntegration(getProductsFunction));

    const productById = products.addResource('{id}');
    productById.addMethod('GET', new apigateway.LambdaIntegration(getProductByIdFunction));

    // Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'API Gateway URL',
    });

    new cdk.CfnOutput(this, 'TableName', {
      value: table.tableName,
      description: 'DynamoDB Table Name',
    });

    new cdk.CfnOutput(this, 'SeedFunctionName', {
      value: seedDataFunction.functionName,
      description: 'Seed Data Function Name',
    });
  }
}
