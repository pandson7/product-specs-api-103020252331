# Product Specifications API - AWS Architecture Diagrams

This directory contains AWS architecture diagrams for the Product Specifications API project, generated based on the technical design specification.

## Generated Diagrams

### 1. product-specs-api-architecture.png
**Main Architecture Overview**
- Shows the core serverless architecture components
- Illustrates the flow from client to API Gateway to Lambda functions to DynamoDB
- Includes monitoring with CloudWatch
- Demonstrates the relationship between Lambda functions and DynamoDB Global Secondary Indexes

**Key Components:**
- Client (User)
- API Gateway (REST API)
- Lambda Functions (getProducts, getProductById)
- DynamoDB Table (ProductSpecifications)
- Global Secondary Indexes (CategoryIndex, BrandIndex)
- CloudWatch (Logs & Metrics)

### 2. product-specs-api-dataflow.png
**Data Flow and Access Patterns**
- Detailed view of how different API requests are processed
- Shows specific DynamoDB access patterns for different query types
- Illustrates the relationship between API endpoints and data access methods

**Key Features:**
- GET /products endpoint with filtering capabilities
- GET /products/{id} endpoint for single item retrieval
- Different DynamoDB access patterns (GSI queries, direct item lookup, table scan)
- CloudWatch logging integration

### 3. product-specs-api-deployment.png
**Complete Deployment Architecture**
- Comprehensive view of all AWS services and their relationships
- Shows security, monitoring, and deployment components
- Illustrates Infrastructure as Code approach with CloudFormation

**Additional Components:**
- Internet Gateway for external access
- IAM Roles for security and permissions
- CloudFormation for infrastructure deployment
- Comprehensive monitoring and logging setup

## Architecture Highlights

### Serverless Design
- **API Gateway**: Handles HTTP requests and routing
- **Lambda Functions**: Stateless compute for business logic
- **DynamoDB**: NoSQL database with on-demand billing

### Data Access Optimization
- **Global Secondary Indexes**: Enable efficient filtering by category and brand
- **Direct Item Access**: Fast retrieval by product ID using primary key
- **Flexible Querying**: Support for various filter combinations

### Monitoring and Observability
- **CloudWatch Logs**: Centralized logging for all components
- **CloudWatch Metrics**: Performance monitoring and alerting
- **Distributed Tracing**: End-to-end request tracking

### Security and Compliance
- **IAM Roles**: Least privilege access for Lambda functions
- **API Gateway**: Request validation and throttling
- **DynamoDB**: Encrypted at rest and in transit

### Infrastructure as Code
- **CloudFormation**: Declarative infrastructure deployment
- **Version Control**: Infrastructure changes tracked and reviewable
- **Reproducible Deployments**: Consistent environments across stages

## API Endpoints

### GET /products
- **Purpose**: List products with optional filtering
- **Query Parameters**: category, brand, limit, lastKey
- **Data Access**: Uses GSI for efficient filtering
- **Response**: Paginated list of products

### GET /products/{id}
- **Purpose**: Retrieve specific product details
- **Path Parameters**: Product ID
- **Data Access**: Direct item lookup using primary key
- **Response**: Single product object or 404 error

## Performance Characteristics

- **Cold Start**: Optimized Lambda functions with minimal dependencies
- **Scalability**: Auto-scaling with serverless architecture
- **Cost Efficiency**: Pay-per-use pricing model
- **Availability**: Multi-AZ deployment with AWS managed services

## Future Enhancements

- **Caching**: API Gateway response caching for improved performance
- **Authentication**: Cognito integration for user management
- **Rate Limiting**: Advanced throttling and quota management
- **Monitoring**: Enhanced observability with X-Ray tracing
