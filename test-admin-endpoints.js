const BASE_URL = "https://aureon-restaurant-api.vercel.app";

// Test endpoints
const endpoints = [
  { method: "GET", path: "/products/", name: "Get Products" },
  { method: "GET", path: "/products/types", name: "Get Product Types" },
  { method: "GET", path: "/products/ingredients", name: "Get Ingredients" },
  { method: "GET", path: "/orders/", name: "Get Orders" },
];

async function testEndpoint(method, path, name) {
  try {
    console.log(`\n▶ Testing: ${name}`);
    console.log(`  ${method} ${BASE_URL}${path}`);
    
    const response = await fetch(`${BASE_URL}${path}`, {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
    });

    console.log(`  Status: ${response.status}`);
    
    if (response.ok) {
      const data = await response.json();
      console.log(`  ✅ SUCCESS - Received ${Array.isArray(data) ? data.length : 1} items`);
      if (Array.isArray(data) && data.length > 0) {
        console.log(`  Sample: ${JSON.stringify(data[0]).substring(0, 100)}...`);
      }
    } else {
      const text = await response.text();
      console.log(`  ❌ ERROR - ${text.substring(0, 200)}`);
    }
  } catch (err) {
    console.log(`  ❌ EXCEPTION - ${err.message}`);
  }
}

async function runTests() {
  console.log("=== Admin Endpoints Diagnostic ===");
  console.log(`Backend: ${BASE_URL}\n`);
  
  for (const endpoint of endpoints) {
    await testEndpoint(endpoint.method, endpoint.path, endpoint.name);
  }
  
  console.log("\n=== Test Complete ===");
}

runTests();
