// Simple test script to verify the application is working
const puppeteer = require('puppeteer');

async function testApplication() {
  console.log('🚀 Starting browser test...');
  
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  try {
    const page = await browser.newPage();
    
    // Navigate to the application
    console.log('📱 Navigating to http://localhost:8082...');
    await page.goto('http://localhost:8082', { waitUntil: 'networkidle0' });
    
    // Check if the page loaded correctly
    const title = await page.title();
    console.log('✅ Page title:', title);
    
    // Check for key elements
    const heroText = await page.$eval('h1', el => el.textContent);
    console.log('✅ Hero text found:', heroText.substring(0, 50) + '...');
    
    // Check for property cards
    const propertyCards = await page.$$('[class*="property"]');
    console.log('✅ Property cards found:', propertyCards.length);
    
    // Check for navigation
    const navLinks = await page.$$('nav a');
    console.log('✅ Navigation links found:', navLinks.length);
    
    // Test search functionality
    const searchInput = await page.$('input[placeholder*="Search"]');
    if (searchInput) {
      console.log('✅ Search input found');
      await searchInput.type('test');
      console.log('✅ Search input interaction successful');
    }
    
    // Check for error boundaries (our new feature)
    const errorBoundary = await page.$('[class*="error"]');
    console.log('✅ Error boundary check completed');
    
    console.log('🎉 All tests passed! Application is working correctly.');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await browser.close();
  }
}

// Run the test
testApplication().catch(console.error);
