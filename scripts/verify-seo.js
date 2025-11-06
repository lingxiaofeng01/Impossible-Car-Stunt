/**
 * SEO Verification Script
 * 
 * This script helps verify that all pages have proper SEO tags:
 * - Title (50-60 characters recommended)
 * - Meta description (150-160 characters recommended)
 * - Canonical URL
 * - Open Graph tags
 * - Twitter Card tags
 * 
 * Usage: Open each page in browser and run this in console
 */

function verifySEO() {
  const results = {
    url: window.location.href,
    title: document.title,
    titleLength: document.title.length,
    description: '',
    descriptionLength: 0,
    keywords: '',
    canonical: '',
    ogTitle: '',
    ogDescription: '',
    ogUrl: '',
    ogImage: '',
    twitterCard: '',
    twitterTitle: '',
    twitterDescription: '',
    twitterImage: '',
    issues: [],
    warnings: [],
    passed: []
  };

  // Check title
  if (results.titleLength === 0) {
    results.issues.push('❌ No title tag found');
  } else if (results.titleLength > 60) {
    results.warnings.push(`⚠️  Title too long (${results.titleLength} chars, recommended: 50-60)`);
  } else if (results.titleLength < 30) {
    results.warnings.push(`⚠️  Title too short (${results.titleLength} chars, recommended: 50-60)`);
  } else {
    results.passed.push(`✅ Title length optimal (${results.titleLength} chars)`);
  }

  // Check if title contains brand suffix (should be removed)
  if (results.title.includes('| Impossible Car Stunt')) {
    results.issues.push('❌ Title contains brand suffix "| Impossible Car Stunt" - should be removed');
  } else {
    results.passed.push('✅ Title does not contain redundant brand suffix');
  }

  // Check meta description
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    results.description = descMeta.content;
    results.descriptionLength = descMeta.content.length;
    
    if (results.descriptionLength > 160) {
      results.warnings.push(`⚠️  Description too long (${results.descriptionLength} chars, recommended: 150-160)`);
    } else if (results.descriptionLength < 120) {
      results.warnings.push(`⚠️  Description too short (${results.descriptionLength} chars, recommended: 150-160)`);
    } else {
      results.passed.push(`✅ Description length optimal (${results.descriptionLength} chars)`);
    }
  } else {
    results.issues.push('❌ No meta description found');
  }

  // Check keywords
  const keywordsMeta = document.querySelector('meta[name="keywords"]');
  if (keywordsMeta) {
    results.keywords = keywordsMeta.content;
    results.passed.push('✅ Keywords meta tag present');
  } else {
    results.warnings.push('⚠️  No keywords meta tag');
  }

  // Check canonical
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    results.canonical = canonicalLink.href;
    
    if (results.canonical.startsWith('https://')) {
      results.passed.push('✅ Canonical URL uses HTTPS');
    } else {
      results.warnings.push('⚠️  Canonical URL should use HTTPS');
    }
    
    if (results.canonical === window.location.href) {
      results.passed.push('✅ Canonical URL matches current URL');
    } else {
      results.warnings.push(`⚠️  Canonical URL (${results.canonical}) differs from current URL (${window.location.href})`);
    }
  } else {
    results.issues.push('❌ No canonical URL found');
  }

  // Check Open Graph tags
  const ogTitleMeta = document.querySelector('meta[property="og:title"]');
  const ogDescMeta = document.querySelector('meta[property="og:description"]');
  const ogUrlMeta = document.querySelector('meta[property="og:url"]');
  const ogImageMeta = document.querySelector('meta[property="og:image"]');

  if (ogTitleMeta) {
    results.ogTitle = ogTitleMeta.content;
    results.passed.push('✅ Open Graph title present');
  } else {
    results.warnings.push('⚠️  No Open Graph title');
  }

  if (ogDescMeta) {
    results.ogDescription = ogDescMeta.content;
    results.passed.push('✅ Open Graph description present');
  } else {
    results.warnings.push('⚠️  No Open Graph description');
  }

  if (ogUrlMeta) {
    results.ogUrl = ogUrlMeta.content;
    results.passed.push('✅ Open Graph URL present');
  } else {
    results.warnings.push('⚠️  No Open Graph URL');
  }

  if (ogImageMeta) {
    results.ogImage = ogImageMeta.content;
    results.passed.push('✅ Open Graph image present');
  } else {
    results.warnings.push('⚠️  No Open Graph image');
  }

  // Check Twitter Card tags
  const twitterCardMeta = document.querySelector('meta[name="twitter:card"]');
  const twitterTitleMeta = document.querySelector('meta[name="twitter:title"]');
  const twitterDescMeta = document.querySelector('meta[name="twitter:description"]');
  const twitterImageMeta = document.querySelector('meta[name="twitter:image"]');

  if (twitterCardMeta) {
    results.twitterCard = twitterCardMeta.content;
    results.passed.push('✅ Twitter Card type present');
  } else {
    results.warnings.push('⚠️  No Twitter Card type');
  }

  if (twitterTitleMeta) {
    results.twitterTitle = twitterTitleMeta.content;
    results.passed.push('✅ Twitter title present');
  } else {
    results.warnings.push('⚠️  No Twitter title');
  }

  if (twitterDescMeta) {
    results.twitterDescription = twitterDescMeta.content;
    results.passed.push('✅ Twitter description present');
  } else {
    results.warnings.push('⚠️  No Twitter description');
  }

  if (twitterImageMeta) {
    results.twitterImage = twitterImageMeta.content;
    results.passed.push('✅ Twitter image present');
  } else {
    results.warnings.push('⚠️  No Twitter image');
  }

  // Print results
  console.log('\n🔍 SEO VERIFICATION REPORT\n');
  console.log('━'.repeat(80));
  console.log(`📄 URL: ${results.url}`);
  console.log('━'.repeat(80));
  
  console.log('\n📋 BASIC INFO:');
  console.log(`Title: ${results.title} (${results.titleLength} chars)`);
  console.log(`Description: ${results.description.substring(0, 100)}... (${results.descriptionLength} chars)`);
  console.log(`Canonical: ${results.canonical}`);
  
  console.log('\n🎯 OPEN GRAPH:');
  console.log(`OG Title: ${results.ogTitle}`);
  console.log(`OG Description: ${results.ogDescription.substring(0, 80)}...`);
  console.log(`OG URL: ${results.ogUrl}`);
  console.log(`OG Image: ${results.ogImage}`);
  
  console.log('\n🐦 TWITTER CARD:');
  console.log(`Card Type: ${results.twitterCard}`);
  console.log(`Twitter Title: ${results.twitterTitle}`);
  console.log(`Twitter Description: ${results.twitterDescription.substring(0, 80)}...`);
  console.log(`Twitter Image: ${results.twitterImage}`);
  
  if (results.issues.length > 0) {
    console.log('\n❌ CRITICAL ISSUES:');
    results.issues.forEach(issue => console.log(issue));
  }
  
  if (results.warnings.length > 0) {
    console.log('\n⚠️  WARNINGS:');
    results.warnings.forEach(warning => console.log(warning));
  }
  
  if (results.passed.length > 0) {
    console.log('\n✅ PASSED CHECKS:');
    results.passed.forEach(pass => console.log(pass));
  }
  
  console.log('\n━'.repeat(80));
  
  const totalChecks = results.issues.length + results.warnings.length + results.passed.length;
  const score = Math.round((results.passed.length / totalChecks) * 100);
  
  console.log(`\n📊 SEO SCORE: ${score}%`);
  console.log(`✅ Passed: ${results.passed.length}`);
  console.log(`⚠️  Warnings: ${results.warnings.length}`);
  console.log(`❌ Issues: ${results.issues.length}`);
  console.log('\n━'.repeat(80));
  
  return results;
}

// Auto-run if in browser console
if (typeof window !== 'undefined') {
  console.log('💡 SEO Verification Script Loaded!');
  console.log('📝 Run verifySEO() to check this page\'s SEO tags');
  console.log('\n📚 Pages to check:');
  console.log('  - Homepage: http://localhost:3000');
  console.log('  - All Games: http://localhost:3000/games');
  console.log('  - Crazy Stunts 3D: http://localhost:3000/games/crazy-stunts-3d');
  console.log('  - Mega Ramp Stunt Cars: http://localhost:3000/games/mega-ramp-stunt-cars');
  console.log('  - Stunt Extreme Car Simulator: http://localhost:3000/games/stunt-extreme-car-simulator');
  console.log('  - Impossible Car Stunt 2022: http://localhost:3000/games/impossible-car-stunt-2022');
}

// Export for Node.js if needed
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { verifySEO };
}

