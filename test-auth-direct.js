const fetch = require('node-fetch');

async function testAuth() {
  console.log('🧪 Testing auth endpoints...\n');

  try {
    // Test direct backend
    console.log('1️⃣ Testing direct backend sign_up...');
    const res1 = await fetch('https://aureon-restaurant-api.vercel.app/auth/sign_up', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test123@example.com', password: 'TestPass123' }),
    });

    console.log(`   Status: ${res1.status}`);
    const data1 = await res1.json();
    console.log('   Response:', JSON.stringify(data1, null, 2));

    // Test via proxy
    console.log('\n2️⃣ Testing via proxy /api/auth/sign_up...');
    const res2 = await fetch('http://localhost:3000/api/auth/sign_up', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test456@example.com', password: 'TestPass456' }),
    });

    console.log(`   Status: ${res2.status}`);
    const data2 = await res2.json();
    console.log('   Response:', JSON.stringify(data2, null, 2));

    // Test GET /auth/users to see if backend is working at all
    console.log('\n3️⃣ Testing GET /auth/users...');
    const res3 = await fetch('https://aureon-restaurant-api.vercel.app/auth/users', {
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

testAuth();
