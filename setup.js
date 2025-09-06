#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚀 Setting up School Management System...\n');

// Check if Node.js version is compatible
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 16) {
  console.error('❌ Node.js version 16 or higher is required');
  console.error(`   Current version: ${nodeVersion}`);
  process.exit(1);
}

console.log('✅ Node.js version check passed');

// Install frontend dependencies
console.log('\n📦 Installing frontend dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Frontend dependencies installed');
} catch (error) {
  console.error('❌ Failed to install frontend dependencies');
  process.exit(1);
}

// Install server dependencies
console.log('\n📦 Installing server dependencies...');
try {
  execSync('npm install', { cwd: 'server', stdio: 'inherit' });
  console.log('✅ Server dependencies installed');
} catch (error) {
  console.error('❌ Failed to install server dependencies');
  process.exit(1);
}

// Create schoolImages directory
const schoolImagesDir = path.join('server', 'schoolImages');
if (!fs.existsSync(schoolImagesDir)) {
  fs.mkdirSync(schoolImagesDir, { recursive: true });
  console.log('✅ Created schoolImages directory');
} else {
  console.log('✅ schoolImages directory already exists');
}

// Check if .env file exists
const envPath = path.join('server', '.env');
if (!fs.existsSync(envPath)) {
  console.log('\n⚠️  .env file not found in server directory');
  console.log('   Please create server/.env with your MySQL credentials:');
  console.log(`   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=school_management
   PORT=5000`);
} else {
  console.log('✅ .env file found');
}

console.log('\n🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Make sure MySQL server is running');
console.log('2. Configure server/.env with your MySQL credentials');
console.log('3. Start the backend server: cd server && npm run dev');
console.log('4. Start the frontend server: npm run dev');
console.log('\n📖 For detailed instructions, see DATABASE_SETUP.md');