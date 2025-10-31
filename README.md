# Product Specifications API

A serverless REST API for managing and retrieving product specifications with flexible JSON schema support.

## Architecture

- **API Gateway**: RESTful endpoints with CORS enabled
- **Lambda Functions**: Node.js 22.x runtime for business logic
- **DynamoDB**: NoSQL database with auto-scaling enabled
- **CDK**: Infrastructure as Code deployment

## API Endpoints

### Base URL
```
https://dqngs0xrvg.execute-api.us-east-1.amazonaws.com/prod/
```

### GET /products
Retrieve all products with optional filtering.

**Query Parameters:**
- `category` (optional) - Filter by product category
- `brand` (optional) - Filter by product brand
- `limit` (optional) - Number of results (default: 50, max: 100)
- `lastKey` (optional) - Pagination token

**Example Requests:**
```bash
# Get all products
curl "https://dqngs0xrvg.execute-api.us-east-1.amazonaws.com/prod/products"

# Filter by category
curl "https://dqngs0xrvg.execute-api.us-east-1.amazonaws.com/prod/products?category=Electronics"

# Filter by brand
curl "https://dqngs0xrvg.execute-api.us-east-1.amazonaws.com/prod/products?brand=Apple"

# Limit results
curl "https://dqngs0xrvg.execute-api.us-east-1.amazonaws.com/prod/products?limit=5"
```

**Response Format:**
```json
{
  "success": true,
  "data": [
    {
      "productId": "ELEC001",
      "name": "iPhone 15 Pro",
      "category": "Electronics",
      "brand": "Apple",
      "specifications": {
        "display": "6.1-inch Super Retina XDR",
        "storage": "256GB",
        "camera": "48MP Main + 12MP Ultra Wide",
        "processor": "A17 Pro chip",
        "color": "Natural Titanium"
      },
      "createdAt": "2025-10-31T03:38:44.846Z",
      "updatedAt": "2025-10-31T03:38:44.846Z"
    }
  ],
  "pagination": {
    "hasMore": false,
    "lastKey": null
  }
}
```

### GET /products/{id}
Retrieve a specific product by ID.

**Path Parameters:**
- `id` (required) - Product identifier

**Example Requests:**
```bash
# Get specific product
curl "https://dqngs0xrvg.execute-api.us-east-1.amazonaws.com/prod/products/ELEC001"
```

**Response Format:**
```json
{
  "success": true,
  "data": {
    "productId": "ELEC001",
    "name": "iPhone 15 Pro",
    "category": "Electronics",
    "brand": "Apple",
    "specifications": {
      "display": "6.1-inch Super Retina XDR",
      "storage": "256GB",
      "camera": "48MP Main + 12MP Ultra Wide",
      "processor": "A17 Pro chip",
      "color": "Natural Titanium"
    },
    "createdAt": "2025-10-31T03:38:44.846Z",
    "updatedAt": "2025-10-31T03:38:44.846Z"
  }
}
```

## Error Responses

All error responses follow this format:
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message"
  }
}
```

**Error Codes:**
- `NOT_FOUND` (404) - Product not found
- `MISSING_PARAMETER` (400) - Required parameter missing
- `INTERNAL_ERROR` (500) - Server error

## Sample Data

The API includes 10 sample products across 4 categories:

### Electronics
- iPhone 15 Pro (Apple)
- MacBook Air M3 (Apple)
- Galaxy S24 Ultra (Samsung)

### Clothing
- Classic Cotton T-Shirt (Nike)
- Denim Jeans (Levi's)
- Running Shoes (Adidas)

### Home & Garden
- Smart Coffee Maker (Keurig)
- Ergonomic Office Chair (Herman Miller)

### Sports & Outdoors
- Professional Tennis Racket (Wilson)
- Yoga Mat Premium (Manduka)

## Data Schema

Products support flexible JSON specifications with core fields:

```json
{
  "productId": "string",      // Unique identifier
  "name": "string",           // Product name
  "category": "string",       // Product category
  "brand": "string",          // Product brand
  "specifications": {         // Flexible JSON attributes
    "key": "value",
    "nested": {
      "attribute": "value"
    },
    "array": ["item1", "item2"]
  },
  "createdAt": "ISO8601",     // Creation timestamp
  "updatedAt": "ISO8601"      // Last update timestamp
}
```

## Deployment

The infrastructure is deployed using AWS CDK:

```bash
# Deploy the stack
npm run deploy

# Destroy the stack
npm run destroy
```

## Testing

Use the provided test script to validate all endpoints:

```bash
./test-api.sh
```

## AWS Resources

- **DynamoDB Table**: ProductSpecifications103020252331
- **Lambda Functions**: 
  - GetProductsFunction103020252331
  - GetProductByIdFunction103020252331
  - SeedDataFunction103020252331
- **API Gateway**: ProductSpecsApi103020252331
- **IAM Roles**: Auto-generated with least privilege access

## Performance

- **Response Time**: < 2 seconds for single product queries
- **Scaling**: Auto-scaling enabled for DynamoDB read/write capacity
- **Billing**: On-demand DynamoDB billing for variable workloads
- **Monitoring**: CloudWatch logs and metrics enabled
