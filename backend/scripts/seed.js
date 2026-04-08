require('dotenv').config();
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

async function seed() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
  });

  console.log('🌱 Starting database seed...');

  const dbName = process.env.DB_NAME || 'auth_db';
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
  await connection.query(`USE \`${dbName}\``);

  await connection.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);
  console.log('✅ Table "users" ready');

  const demoEmail = 'demo@example.com';
  const [existing] = await connection.query('SELECT id FROM users WHERE email = ?', [demoEmail]);

  if (existing.length === 0) {
    const hashedPassword = await bcrypt.hash('password123', 12);
    await connection.query('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [
      'Demo User', demoEmail, hashedPassword
    ]);
    console.log('✅ Demo user created:');
    console.log('   Email   : demo@example.com');
    console.log('   Password: password123');
  } else {
    console.log('ℹ️  Demo user already exists, skipping.');
  }

  await connection.end();
  console.log('🎉 Seed completed!');
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});
