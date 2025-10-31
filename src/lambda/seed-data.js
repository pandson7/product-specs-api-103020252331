const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
  {
    productId: 'ELEC001',
    name: 'iPhone 15 Pro',
    category: 'Electronics',
    brand: 'Apple',
    specifications: {
      display: '6.1-inch Super Retina XDR',
      storage: '256GB',
      camera: '48MP Main + 12MP Ultra Wide',
      processor: 'A17 Pro chip',
      color: 'Natural Titanium'
    }
  },
  {
    productId: 'ELEC002',
    name: 'MacBook Air M3',
    category: 'Electronics',
    brand: 'Apple',
    specifications: {
      display: '13.6-inch Liquid Retina',
      processor: 'Apple M3 chip',
      memory: '16GB',
      storage: '512GB SSD',
      color: 'Midnight'
    }
  },
  {
    productId: 'ELEC003',
    name: 'Galaxy S24 Ultra',
    category: 'Electronics',
    brand: 'Samsung',
    specifications: {
      display: '6.8-inch Dynamic AMOLED 2X',
      storage: '512GB',
      camera: '200MP Main + 50MP Periscope',
      processor: 'Snapdragon 8 Gen 3',
      spen: true
    }
  },
  {
    productId: 'CLOTH001',
    name: 'Classic Cotton T-Shirt',
    category: 'Clothing',
    brand: 'Nike',
    specifications: {
      material: '100% Cotton',
      fit: 'Regular',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['White', 'Black', 'Navy'],
      care: 'Machine wash cold'
    }
  },
  {
    productId: 'CLOTH002',
    name: 'Denim Jeans',
    category: 'Clothing',
    brand: 'Levi\'s',
    specifications: {
      material: '98% Cotton, 2% Elastane',
      fit: '511 Slim',
      waist: '32',
      length: '32',
      color: 'Dark Blue',
      style: 'Mid-rise'
    }
  },
  {
    productId: 'CLOTH003',
    name: 'Running Shoes',
    category: 'Clothing',
    brand: 'Adidas',
    specifications: {
      type: 'Running',
      size: '10.5',
      material: 'Mesh upper with rubber sole',
      technology: 'Boost midsole',
      color: 'Core Black',
      weight: '280g'
    }
  },
  {
    productId: 'HOME001',
    name: 'Smart Coffee Maker',
    category: 'Home & Garden',
    brand: 'Keurig',
    specifications: {
      capacity: '12 cups',
      features: ['WiFi enabled', 'Voice control', 'Auto-brew'],
      compatibility: 'K-Cup pods',
      dimensions: '13.1" x 9.9" x 13.3"',
      warranty: '1 year'
    }
  },
  {
    productId: 'HOME002',
    name: 'Ergonomic Office Chair',
    category: 'Home & Garden',
    brand: 'Herman Miller',
    specifications: {
      material: 'Mesh back with fabric seat',
      adjustments: ['Height', 'Armrests', 'Lumbar support'],
      weight_capacity: '350 lbs',
      dimensions: '27" W x 27" D x 41-45" H',
      warranty: '12 years'
    }
  },
  {
    productId: 'SPORT001',
    name: 'Professional Tennis Racket',
    category: 'Sports & Outdoors',
    brand: 'Wilson',
    specifications: {
      weight: '300g',
      head_size: '100 sq in',
      string_pattern: '16x19',
      grip_size: '4 1/4',
      material: 'Graphite composite',
      level: 'Intermediate to Advanced'
    }
  },
  {
    productId: 'SPORT002',
    name: 'Yoga Mat Premium',
    category: 'Sports & Outdoors',
    brand: 'Manduka',
    specifications: {
      material: 'Natural rubber',
      thickness: '6mm',
      dimensions: '71" x 24"',
      texture: 'Non-slip surface',
      eco_friendly: true,
      color: 'Deep Purple'
    }
  }
];

exports.handler = async (event) => {
  try {
    const tableName = process.env.TABLE_NAME;
    const timestamp = new Date().toISOString();
    
    for (const product of sampleProducts) {
      const command = new PutCommand({
        TableName: tableName,
        Item: {
          ...product,
          createdAt: timestamp,
          updatedAt: timestamp,
        },
      });
      
      await docClient.send(command);
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: `Successfully seeded ${sampleProducts.length} products`,
      }),
    };
  } catch (error) {
    console.error('Error seeding data:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: error.message,
      }),
    };
  }
};
