const BASE_URL = "https://aureon-restaurant-api.vercel.app";

async function testEndpoint() {
  try {
    console.log(`Testing: GET ${BASE_URL}/products/`);
    
    const response = await fetch(`${BASE_URL}/products/`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      const data = await response.json();
      console.log(`✅ SUCCESS - Got ${data.length} products\n`);
      
      if (data.length > 0) {
        console.log("First product structure:");
        console.log(JSON.stringify(data[0], null, 2));
      }
    } else {
      console.log(`❌ ERROR - Status ${response.status}`);
    }
  } catch (err) {
    console.log(`❌ EXCEPTION - ${err.message}`);
  }
}

testEndpoint();
