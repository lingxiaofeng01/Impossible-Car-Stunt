const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Icon sizes to generate
const icons = [
  { name: 'apple-touch-icon.png', size: 180, description: 'Apple Touch Icon' },
  { name: 'android-chrome-192x192.png', size: 192, description: 'Android Chrome 192x192' },
  { name: 'android-chrome-512x512.png', size: 512, description: 'Android Chrome 512x512' },
  { name: 'mstile-150x150.png', size: 150, description: 'Microsoft Tile 150x150' },
  { name: 'favicon-16x16.png', size: 16, description: 'Favicon 16x16' },
  { name: 'favicon-32x32.png', size: 32, description: 'Favicon 32x32' },
  { name: 'favicon-48x48.png', size: 48, description: 'Favicon 48x48' },
];

const publicDir = path.join(__dirname, '..', 'public');
const svgPath = path.join(publicDir, 'favicon.svg');

// Check if sharp is installed
try {
  require.resolve('sharp');
} catch (e) {
  console.error('❌ Error: sharp package is not installed.');
  console.error('📦 Please install it by running: npm install sharp');
  process.exit(1);
}

// Check if SVG file exists
if (!fs.existsSync(svgPath)) {
  console.error('❌ Error: favicon.svg not found in public directory');
  process.exit(1);
}

console.log('🎨 Starting icon generation...\n');

// Generate PNG icons
async function generateIcons() {
  const svgBuffer = fs.readFileSync(svgPath);
  
  for (const icon of icons) {
    try {
      const outputPath = path.join(publicDir, icon.name);
      
      await sharp(svgBuffer)
        .resize(icon.size, icon.size, {
          fit: 'contain',
          background: { r: 0, g: 0, b: 0, alpha: 0 }
        })
        .png()
        .toFile(outputPath);
      
      console.log(`✅ Generated ${icon.name} (${icon.size}x${icon.size}) - ${icon.description}`);
    } catch (err) {
      console.error(`❌ Error generating ${icon.name}:`, err.message);
    }
  }
  
  console.log('\n🎉 Icon generation complete!');
  console.log('\n📋 Next steps:');
  console.log('1. Check the /public folder for generated icons');
  console.log('2. Test favicons in different browsers');
  console.log('3. Use https://realfavicongenerator.net/favicon_checker to validate');
  console.log('\n💡 Note: For favicon.ico, you may want to use an online tool like:');
  console.log('   https://realfavicongenerator.net/ or https://favicon.io/');
}

generateIcons().catch(err => {
  console.error('❌ Fatal error:', err);
  process.exit(1);
});

