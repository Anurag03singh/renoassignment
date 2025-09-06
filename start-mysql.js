#!/usr/bin/env node

import { execSync } from 'child_process';
import { platform } from 'os';

console.log('🔍 Checking MySQL status...\n');

const currentPlatform = platform();

try {
  if (currentPlatform === 'win32') {
    // Windows
    console.log('🪟 Detected Windows system');
    
    try {
      // Check if MySQL service exists and is running
      const result = execSync('sc query mysql', { encoding: 'utf8' });
      
      if (result.includes('RUNNING')) {
        console.log('✅ MySQL service is already running');
      } else {
        console.log('🔄 Starting MySQL service...');
        execSync('net start mysql', { stdio: 'inherit' });
        console.log('✅ MySQL service started successfully');
      }
    } catch (error) {
      console.log('⚠️  MySQL service not found or not installed');
      console.log('Please install MySQL Server or start it manually');
      console.log('Download from: https://dev.mysql.com/downloads/mysql/');
    }
    
  } else if (currentPlatform === 'darwin') {
    // macOS
    console.log('🍎 Detected macOS system');
    
    try {
      execSync('brew services start mysql', { stdio: 'inherit' });
      console.log('✅ MySQL started via Homebrew');
    } catch (error) {
      console.log('⚠️  Could not start MySQL via Homebrew');
      console.log('Try: brew install mysql && brew services start mysql');
    }
    
  } else {
    // Linux
    console.log('🐧 Detected Linux system');
    
    try {
      execSync('sudo systemctl start mysql', { stdio: 'inherit' });
      console.log('✅ MySQL started via systemctl');
    } catch (error) {
      console.log('⚠️  Could not start MySQL via systemctl');
      console.log('Try: sudo apt-get install mysql-server');
    }
  }
  
  console.log('\n🎯 Next steps:');
  console.log('1. Verify MySQL is running');
  console.log('2. Check your credentials in server/.env');
  console.log('3. Run: npm run server');
  
} catch (error) {
  console.error('❌ Error checking MySQL:', error.message);
  console.log('\n📖 Manual MySQL setup:');
  console.log('1. Install MySQL Server for your operating system');
  console.log('2. Start the MySQL service');
  console.log('3. Update server/.env with correct credentials');
}