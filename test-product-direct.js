const fetch = require('node-fetch');

async function testProductCreation() {
  console.log('🧪 Testing product creation...\n');

  try {
    // Test creating a product without auth
    console.log('1️⃣ Testing POST /products/ without authentication...');
    const res1 = await fetch('https://aureon-restaurant-api.vercel.app/products/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Product',
        price: 100,
        stock: 10,
        product_type: 1,
        image_url: 'https://example.com/image.jpg',
        description: 'Test'
      }),
    });

    console.log(`   Status: ${res1.status}`);
    const data1 = await res1.json();
    console.log('   Response:', JSON.stringify(data1, null, 2));

    // Test with a dummy token
    console.log('\n2️⃣ Testing POST /products/ with dummy Bearer token...');
    const res2 = await fetch('https://aureon-restaurant-api.vercel.app/products/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer dummy-token-12345'
      },
      body: JSON.stringify({
        name: 'codigo a la carbonara',
        price: 200,
        stock: 495,
        product_type: 8,
        image_url: 'https://res.cloudinary.com/dkn56hz7u/image/upload/v1777457881/aureon/dishes/ee5fneyhwmkvxifgcbuo.png',
        description: 'Test product'
      }),
    });

    console.log(`   Status: ${res2.status}`);
    const data2 = await res2.json();
    console.log('   Response:', JSON.stringify(data2, null, 2));

    // Test GET /products/types to see product types
    console.log('\n3️⃣ Testing GET /products/types to see available types...');
    const res3 = await fetch('https://aureon-restaurant-api.vercel.app/products/types', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    console.log(`   Status: ${res3.status}`);
    const data3 = await res3.json();
    console.log('   Response:', JSON.stringify(data3, null, 2));

  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

testProductCreation();
