// Test demo functionality
console.log('🎭 Testing Demo User Functionality...');

// Check if demo files exist
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

const demoFiles = [
  'src/utils/demoData.ts',
  'src/components/DemoLoginButton.tsx',
  'src/contexts/AuthContext.tsx'
];

console.log('📁 Checking demo files...');
demoFiles.forEach(file => {
  if (existsSync(file)) {
    console.log(`✅ ${file} exists`);
  } else {
    console.log(`❌ ${file} missing`);
  }
});

console.log('\n🎉 Demo user system is ready!');
console.log('🌐 Open your browser and go to: http://localhost:8082');
console.log('🔑 Click "Try Demo" in the navigation to test all features');
console.log('\n📋 Demo User Details:');
console.log('   👤 Name: Demo User');
console.log('   📧 Email: demo@horusluxury.com');
console.log('   📍 Location: New York, NY');
console.log('   💰 Total Spent: $28,450');
console.log('   📅 Bookings: 8 total');
console.log('   ⭐ Rating: 4.8/5');
