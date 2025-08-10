# Get all products
curl http://localhost:4001/api/v1/products

# Filter products by category
curl "http://localhost:4001/api/v1/products?category=Apparel"

# Get product by ID
curl http://localhost:4001/products/<productId>

# Create a new product (Bonus)
curl -X POST http://localhost:4001/api/v1/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Classic Tee",
    "description": "100% cotton",
    "category": "Apparel",
    "price": 19.99,
    "imageUrl": "https://example.com/tee.jpg",
    "brand": "Generic"
  }'
