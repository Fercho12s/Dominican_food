const { v2: cloudinary } = require('cloudinary');
const fetch = require('node-fetch');

cloudinary.config({
  cloud_name: 'dkn56hz7u',
  api_key: '699523889768486',
  api_secret: 'dK3rIUIDNKskXwfy9PUYT1N-mEc',
});

const BACKEND_URL = 'https://aureon-restaurant-api.vercel.app';

const LOCAL_IMAGES = [
  { name: 'Bistec con Papas', local: '/dishes/bistec-papas.png', id: 1 },
  { name: 'Chuleta a la Parrilla', local: '/dishes/chuleta-parrilla.png', id: 2 },
  { name: 'Lomo al Punto', local: '/dishes/lomo-al-punto.png', id: 3 },
  { name: 'Filete con Vegetales', local: '/dishes/filete-vegetales.png', id: 4 },
  { name: 'Pechuga a la Parrilla', local: '/dishes/pechuga-parrilla.png', id: 5 },
  { name: 'Pinchos Dominicanos', local: '/dishes/pinchos-dominicanos.png', id: 6 },
];

async function uploadToCloudinary(imageUrl, productName) {
  try {
    console.log(`Uploading: ${productName}...`);

    const result = await cloudinary.uploader.upload(imageUrl, {
      folder: 'aureon/dishes',
      public_id: productName.toLowerCase().replace(/\s+/g, '-'),
      quality: 'auto',
      fetch_format: 'auto',
    });

    console.log(`✅ ${productName}: ${result.secure_url}`);
    return result.secure_url;
  } catch (error) {
    console.error(`❌ Error uploading ${productName}:`, error.message);
    return null;
  }
}

async function updateProductImage(productId, imageUrl, token) {
  try {
    const response = await fetch(`${BACKEND_URL}/products/${productId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        image_url: imageUrl,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    console.log(`✅ Product ${productId} updated with new image URL`);
    return true;
  } catch (error) {
    console.error(`❌ Error updating product ${productId}:`, error.message);
    return false;
  }
}

async function main() {
  console.log('🚀 Starting migration to Cloudinary...\n');

  // Get auth token (you need to set up a user first)
  console.log('⚠️  Note: You need a valid auth token to update products.');
  console.log('📝 Steps:');
  console.log('1. Run: npm run dev (to start the app)');
  console.log('2. Login to /admin');
  console.log('3. Get your token from localStorage in browser console');
  console.log('4. Update the AUTH_TOKEN variable below\n');

  const AUTH_TOKEN = process.env.AUTH_TOKEN || null;

  if (!AUTH_TOKEN) {
    console.log('ℹ️  Skipping product updates (no AUTH_TOKEN)');
    console.log('📋 Here are the image URLs that would be used:\n');
  }

  const migrations = [];

  for (const image of LOCAL_IMAGES) {
    // For now, just upload to Cloudinary
    // The backend URLs will be returned for manual update or can be automated with auth
    const cloudinaryUrl = await uploadToCloudinary(
      `${BACKEND_URL}${image.local}`,
      image.name
    );

    if (cloudinaryUrl) {
      migrations.push({
        id: image.id,
        name: image.name,
        oldUrl: image.local,
        newUrl: cloudinaryUrl,
      });
    }

    // Small delay between uploads to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  console.log('\n📊 Migration Summary:');
  console.log('='.repeat(80));

  migrations.forEach((m, index) => {
    console.log(`\n${index + 1}. ${m.name}`);
    console.log(`   ID: ${m.id}`);
    console.log(`   Old: ${m.oldUrl}`);
    console.log(`   New: ${m.newUrl}`);
  });

  console.log('\n✅ All images uploaded to Cloudinary!');
  console.log('\n📌 Next steps:');
  console.log('1. Copy the URLs above');
  console.log('2. Update each product in /admin/productos with the new Cloudinary URL');
  console.log('   OR use the API to batch update them');
}

main().catch(console.error);
