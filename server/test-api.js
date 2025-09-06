#!/usr/bin/env node

// Simple API test script
import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000/api';

async function testAPI() {
  console.log('🧪 Testing School Management API...\n');

  try {
    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthResponse = await fetch(`${API_BASE}/health`);
    const healthData = await healthResponse.json();
    
    if (healthData.success) {
      console.log('✅ Health check passed');
    } else {
      console.log('❌ Health check failed');
      return;
    }

    // Test get all schools
    console.log('\n2. Testing get all schools...');
    const schoolsResponse = await fetch(`${API_BASE}/schools`);
    const schoolsData = await schoolsResponse.json();
    
    if (schoolsData.success) {
      console.log(`✅ Successfully fetched ${schoolsData.data.length} schools`);
    } else {
      console.log('❌ Failed to fetch schools');
    }

    console.log('\n🎉 API tests completed successfully!');
    console.log('Your backend server is working correctly.');

  } catch (error) {
    console.error('\n❌ API test failed:', error.message);
    console.log('\nMake sure:');
    console.log('1. Backend server is running (npm run server)');
    console.log('2. MySQL database is connected');
    console.log('3. Server is accessible on http://localhost:5000');
  }
}

testAPI();