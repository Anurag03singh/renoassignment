import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'school_management'
};

// Create connection pool for better performance
const pool = mysql.createPool({
  ...dbConfig,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Function to create database and table if they don't exist
export const initializeDatabase = async () => {
  try {
    console.log('🔄 Attempting to connect to MySQL...');
    
    // Create connection without database to create database if needed
    const connection = await mysql.createConnection({
      host: dbConfig.host,
      user: dbConfig.user,
      password: dbConfig.password
    });

    // Create database if it doesn't exist
    await connection.execute(`CREATE DATABASE IF NOT EXISTS ${dbConfig.database}`);
    console.log(`✅ Database '${dbConfig.database}' created or already exists`);
    
    await connection.end();

    // Now connect to the database and create table
    const dbConnection = await pool.getConnection();
    
    // Create schools table if it doesn't exist
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS schools (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name TEXT NOT NULL,
        address TEXT NOT NULL,
        city TEXT NOT NULL,
        state TEXT NOT NULL,
        contact VARCHAR(15) NOT NULL,
        image TEXT,
        email_id TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;
    
    await dbConnection.execute(createTableQuery);
    console.log('✅ Schools table created or already exists');
    
    dbConnection.release();
    
    return true;
  } catch (error) {
    console.error('❌ Database initialization error:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('\n🚨 MySQL Connection Failed!');
      console.error('Please make sure MySQL server is running:');
      console.error('  • Windows: Start MySQL service or run "net start mysql"');
      console.error('  • macOS: brew services start mysql');
      console.error('  • Linux: sudo systemctl start mysql');
      console.error('\nOr check your database credentials in server/.env file');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\n🚨 MySQL Access Denied!');
      console.error('Please check your database credentials in server/.env file');
      console.error('Make sure the username and password are correct');
    }
    
    throw error;
  }
};

export default pool;