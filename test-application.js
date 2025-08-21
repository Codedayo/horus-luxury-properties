// Simple test to verify the application is working
import http from 'http';

function testApplication() {
  console.log('🧪 Testing Horus Luxury Properties Application...');
  
  const options = {
    hostname: 'localhost',
    port: 8082,
    path: '/',
    method: 'GET'
  };

  const req = http.request(options, (res) => {
    console.log(`✅ Server Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      // Check for key content
      const hasHorus = data.includes('Horus');
      const hasLuxury = data.includes('Luxury');
      const hasProperties = data.includes('Properties');
      const hasReact = data.includes('react');
      
      console.log(`✅ Horus branding: ${hasHorus ? '✓' : '✗'}`);
      console.log(`✅ Luxury content: ${hasLuxury ? '✓' : '✗'}`);
      console.log(`✅ Properties content: ${hasProperties ? '✓' : '✗'}`);
      console.log(`✅ React app: ${hasReact ? '✓' : '✗'}`);
      
      if (hasHorus && hasLuxury && hasProperties && hasReact) {
        console.log('🎉 Application is working correctly!');
        console.log('🌐 Open your browser and go to: http://localhost:8082');
      } else {
        console.log('⚠️  Some content may not be loading properly');
      }
    });
  });

  req.on('error', (e) => {
    console.error(`❌ Error: ${e.message}`);
  });

  req.end();
}

testApplication();
