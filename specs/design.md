# Technical Design Document

## Architecture Overview

The Product Specifications API follows a serverless architecture pattern using AWS services. The system consists of API Gateway for request routing, Lambda functions for business logic, and DynamoDB for data persistence.

## System Components

### API Gateway
- **Purpose**: HTTP API endpoint management and request routing
- **Configuration**: RESTful endpoints with CORS enabled
- **Security**: Basic throttling and request validation
- **Endpoints**:
  - `GET /products` - List all products with optional filtering
  - `GET /products/{id}` - Retrieve specific product by ID

### Lambda Functions
- **Runtime**: Node.js 18.x
- **Functions**:
  - `getProducts` - Handles product listing and filtering
  - `getProductById` - Handles single product retrieval
- **Memory**: 256 MB
- **Timeout**: 30 seconds
- **Environment Variables**: DynamoDB table name

### DynamoDB Table
- **Table Name**: ProductSpecifications
- **Primary Key**: productId (String)
- **Billing Mode**: On-demand
- **Attributes**:
  - `productId` (String) - Primary key
  - `name` (String) - Product name
  - `category` (String) - Product category
  - `brand` (String) - Product brand
  - `specifications` (Map) - Flexible JSON attributes
  - `createdAt` (String) - ISO timestamp
  - `updatedAt` (String) - ISO timestamp

### Global Secondary Indexes
- **CategoryIndex**: 
  - Partition Key: category
  - Sort Key: productId
- **BrandIndex**:
  - Partition Key: brand
  - Sort Key: productId

## Data Model

### Product Schema
```json
{
  "productId": "string",
  "name": "string",
  "category": "string", 
  "brand": "string",
  "specifications": {
    "flexible": "attributes",
    "custom": "fields"
  },
  "createdAt": "ISO8601 timestamp",
  "updatedAt": "ISO8601 timestamp"
}
```

### Sample Data Categories
- Electronics (smartphones, laptops, tablets)
- Clothing (shirts, pants, shoes)
- Home & Garden (furniture, appliances)
- Sports & Outdoors (equipment, apparel)

## API Design

### Endpoints

#### GET /products
- **Purpose**: Retrieve all products with optional filtering
- **Query Parameters**:
  - `category` (optional) - Filter by product category
  - `brand` (optional) - Filter by product brand
  - `limit` (optional) - Number of results (default: 50, max: 100)
  - `lastKey` (optional) - Pagination token
- **Response**: Array of product objects with pagination metadata

#### GET /products/{id}
- **Purpose**: Retrieve specific product by ID
- **Path Parameters**:
  - `id` (required) - Product identifier
- **Response**: Single product object or 404 error

### Response Format
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "hasMore": boolean,
    "lastKey": "string"
  }
}
```

### Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "string",
    "message": "string"
  }
}
```

## Infrastructure Components

### CDK Stack Structure
- **API Stack**: API Gateway and Lambda functions
- **Database Stack**: DynamoDB table and indexes
- **IAM Roles**: Lambda execution roles with DynamoDB permissions

### Security Considerations
- Lambda functions have minimal IAM permissions
- DynamoDB access restricted to specific operations
- API Gateway request validation enabled
- No authentication required (prototype)

## Deployment Architecture

```
Internet → API Gateway → Lambda Functions → DynamoDB
                    ↓
              CloudWatch Logs
```

## Performance Considerations
- DynamoDB on-demand billing for variable workloads
- Lambda cold start optimization with minimal dependencies
- Efficient query patterns using GSI for filtering
- Response caching at API Gateway level (future enhancement)

## Monitoring and Logging
- CloudWatch Logs for Lambda function execution
- API Gateway access logs
- DynamoDB metrics for read/write capacity
- Basic error tracking and alerting

## Sample Data Strategy
- Predefined sample products covering multiple categories
- Realistic product specifications with varied attributes
- Data seeding through Lambda function or CDK custom resource
- Minimum 10 products across 4 categories
