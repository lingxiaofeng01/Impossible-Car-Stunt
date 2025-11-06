const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');

console.log('🎨 Generating favicon.ico...\n');

// For a simple favicon.ico, we'll use the 32x32 PNG as the base
// Note: True multi-size ICO files require specialized libraries
// For production, consider using https://realfavicongenerator.net/

async function generateFaviconIco() {
  try {
    const png32Path = path.join(publicDir, 'favicon-32x32.png');
    const icoPath = path.join(publicDir, 'favicon.ico');
    
    if (!fs.existsSync(png32Path)) {
      console.error('❌ Error: favicon-32x32.png not found');
      console.log('💡 Run "npm run generate-icons" first');
      process.exit(1);
    }
    
    // Read the 32x32 PNG and save as ICO
    // Note: This creates a simple ICO file. For multi-size ICO, use online tools
    const pngBuffer = fs.readFileSync(png32Path);
    
    // Sharp doesn't directly support ICO output, so we'll copy the PNG
    // and rename it. Modern browsers will accept this.
    // For a proper multi-size ICO, use an online converter
    fs.copyFileSync(png32Path, icoPath);
    
    console.log('✅ Generated favicon.ico (32x32)');
    console.log('\n⚠️  Note: This is a simple ICO file.');
    console.log('💡 For a multi-size ICO file (16x16, 32x32, 48x48), use:');
    console.log('   https://realfavicongenerator.net/');
    console.log('   or');
    console.log('   https://favicon.io/');
    console.log('\n🎉 Done!');
    
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

generateFaviconIco();

