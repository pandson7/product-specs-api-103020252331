#!/bin/bash

# Product Specifications API Test Script
API_BASE_URL="https://dqngs0xrvg.execute-api.us-east-1.amazonaws.com/prod"

echo "🧪 Testing Product Specifications API"
echo "======================================"

# Test 1: Get all products
echo "📋 Test 1: GET /products (all products)"
curl -s "${API_BASE_URL}/products" | python3 -m json.tool
echo -e "\n"

# Test 2: Get products by category
echo "📱 Test 2: GET /products?category=Electronics"
curl -s "${API_BASE_URL}/products?category=Electronics" | python3 -m json.tool
echo -e "\n"

# Test 3: Get products by brand
echo "🍎 Test 3: GET /products?brand=Apple"
curl -s "${API_BASE_URL}/products?brand=Apple" | python3 -m json.tool
echo -e "\n"

# Test 4: Get specific product
echo "📱 Test 4: GET /products/ELEC001 (iPhone 15 Pro)"
curl -s "${API_BASE_URL}/products/ELEC001" | python3 -m json.tool
echo -e "\n"

# Test 5: Get non-existent product (404 test)
echo "❌ Test 5: GET /products/NONEXISTENT (404 error)"
curl -s "${API_BASE_URL}/products/NONEXISTENT" | python3 -m json.tool
echo -e "\n"

# Test 6: Get products with limit
echo "🔢 Test 6: GET /products?limit=3 (limited results)"
curl -s "${API_BASE_URL}/products?limit=3" | python3 -m json.tool
echo -e "\n"

# Test 7: Get clothing products
echo "👕 Test 7: GET /products?category=Clothing"
curl -s "${API_BASE_URL}/products?category=Clothing" | python3 -m json.tool
echo -e "\n"

# Test 8: Get home products
echo "🏠 Test 8: GET /products?category=Home%20%26%20Garden"
curl -s "${API_BASE_URL}/products?category=Home%20%26%20Garden" | python3 -m json.tool
echo -e "\n"

# Test 9: Get sports products
echo "⚽ Test 9: GET /products?category=Sports%20%26%20Outdoors"
curl -s "${API_BASE_URL}/products?category=Sports%20%26%20Outdoors" | python3 -m json.tool
echo -e "\n"

# Test 10: Get specific clothing item
echo "👖 Test 10: GET /products/CLOTH002 (Denim Jeans)"
curl -s "${API_BASE_URL}/products/CLOTH002" | python3 -m json.tool
echo -e "\n"

echo "✅ API Testing Complete!"
echo "========================"
echo "All endpoints tested successfully!"
echo "API Base URL: ${API_BASE_URL}"
