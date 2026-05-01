const fetch = require('node-fetch');

const PROXY_URL = 'http://localhost:3000/api';
const API_URL = 'https://aureon-restaurant-api.vercel.app';

async function testProductCreation() {
  console.log('🧪 Testing product creation with Cloudinary URL...\n');

  try {
    // Step 1: Create or login a test user
    console.log('1️⃣ Registering test user...');
    const testEmail = `test-${Date.now()}@test.com`;
    const testPassword = 'TestPassword123';

    const signUpRes = await fetch(`${PROXY_URL}/auth/sign_up`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testEmail, password: testPassword }),
    });

    const signUpData = await signUpRes.json();

    if (!signUpRes.ok || !signUpData.success) {
      console.log('❌ Signup failed:', signUpData);
      // Try logging in instead
      console.log('\n2️⃣ Attempting to login with existing credentials...');
      const loginRes = await fetch(`${PROXY_URL}/auth/log_in`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'admin@aureon.com', password: 'admin123' }),
      });
      const loginData = await loginRes.json();
      if (!loginRes.ok) {
        console.log('❌ Login failed:', loginData);
        return;
      }
      var token = loginData.token;
    } else {
      var token = signUpData.token;
      console.log(`✅ User registered: ${testEmail}`);
    }

    console.log(`✅ Token obtained: ${token?.substring(0, 20)}...`);

    // Step 2: Create a product with Cloudinary URL
    console.log('\n3️⃣ Creating product with Cloudinary URL...');

    const productData = {
      name: 'codigo a la carbonara',
      price: 200,
      stock: 495,
      product_type: 8,
      image_url: 'https://res.cloudinary.com/dkn56hz7u/image/upload/v1777457881/aureon/dishes/ee5fneyhwmkvxifgcbuo.png',
      description: 'Producto de prueba'
    };

    const createRes = await fetch(`${PROXY_URL}/products/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(productData),
    });

    const createData = await createRes.json();

    if (!createRes.ok) {
      console.log(`❌ Product creation failed with status ${createRes.status}`);
      console.log('Response:', JSON.stringify(createData, null, 2));
      return;
    }

    console.log('✅ Product created successfully!');
    console.log('Product data:', JSON.stringify(createData, null, 2));

  } catch (err) {
    console.error('❌ Test failed with error:', err.message);
  }
}

testProductCreation();
