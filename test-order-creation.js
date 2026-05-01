const fetch = require('node-fetch');

const PROXY_URL = 'http://localhost:3000/api';

// UUID to integer conversion (same as in lib/api.ts)
function uuidToUserId(uuid) {
  let hash = 0;
  for (let i = 0; i < uuid.length; i++) {
    const char = uuid.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash) % 2147483647;
}

async function testOrderCreation() {
  console.log('🧪 Testing order creation with UUID conversion...\n');

  try {
    // Step 1: Get a test user (login or register)
    console.log('1️⃣ Logging in with admin account...');
    const loginRes = await fetch(`${PROXY_URL}/auth/log_in`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@aureon.com',
        password: 'admin123'
      }),
    });

    const loginData = await loginRes.json();

    if (!loginRes.ok) {
      console.log('❌ Login failed:', loginData);
      return;
    }

    const token = loginData.token;
    const userId = loginData.user_id || loginData.id; // Get user ID from response

    console.log(`✅ Login successful`);
    console.log(`   Token: ${token?.substring(0, 20)}...`);
    console.log(`   User ID (UUID): ${userId}`);

    // Step 2: Test order creation with UUID conversion
    console.log('\n2️⃣ Creating order with product IDs [1, 2]...');

    // Convert UUID to integer (this is what the fixed code does)
    const convertedUserId = uuidToUserId(userId);
    console.log(`   Converting UUID to integer: ${convertedUserId}`);

    const orderRes = await fetch(`${PROXY_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        user_id: convertedUserId,
        product_ids: [1, 2]
      }),
    });

    const orderData = await orderRes.json();

    if (!orderRes.ok) {
      console.log(`❌ Order creation failed with status ${orderRes.status}`);
      console.log('Response:', JSON.stringify(orderData, null, 2));
      return;
    }

    console.log('✅ Order created successfully!');
    console.log('Order data:', JSON.stringify(orderData, null, 2));

    // Step 3: Verify order was actually created by fetching all orders
    console.log('\n3️⃣ Fetching all orders to verify creation...');
    const ordersRes = await fetch(`${PROXY_URL}/orders/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const ordersData = await ordersRes.json();

    if (!ordersRes.ok) {
      console.log(`❌ Fetch orders failed with status ${ordersRes.status}`);
      console.log('Response:', JSON.stringify(ordersData, null, 2));
      return;
    }

    console.log('✅ Orders fetched successfully!');
    console.log(`   Total orders: ${ordersData.length}`);
    if (ordersData.length > 0) {
      console.log(`   Latest order:`, JSON.stringify(ordersData[ordersData.length - 1], null, 2));
    }

  } catch (err) {
    console.error('❌ Test failed with error:', err.message);
  }
}

testOrderCreation();
