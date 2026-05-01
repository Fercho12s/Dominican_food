const BASE_URL = "https://aureon-restaurant-api.vercel.app";

// Test different variants of ingredients endpoint
const endpoints = [
  "/products/ingredients",
  "/products/ingredients/",
  "/ingredients",
  "/ingredients/",
];

async function testEndpoint(path) {
  try {
    console.log(`\n▶ Testing: GET ${BASE_URL}${path}`);
    
    const response = await fetch(`${BASE_URL}${path}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    console.log(`  Status: ${response.status}`);
    
    if (response.ok) {
      const data = await response.json();
      console.log(`  ✅ SUCCESS - Got ${Array.isArray(data) ? data.length : Object.keys(data).length} items`);
      console.log(`  Sample: ${JSON.stringify(data).substring(0, 150)}...`);
    } else {
      const text = await response.text();
      console.log(`  ❌ ERROR - ${text.substring(0, 200)}`);
    }
  } catch (err) {
    console.log(`  ❌ EXCEPTION - ${err.message}`);
  }
}

async function runTests() {
  console.log("=== Testing Ingredients Endpoint Variants ===\n");
  
  for (const endpoint of endpoints) {
    await testEndpoint(endpoint);
  }
  
  console.log("\n=== Test Complete ===");
}

runTests();
