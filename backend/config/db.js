const mysql = require('mysql2/promise');
require('dotenv').config();

// Force standard IPv4 address and specific XAMPP port
const dbConfig = {
  host: '127.0.0.1', 
  port: 3307,
  user: 'root',
  password: '',
  database: 'citycare_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
};

console.log(`Connecting to MySQL at ${dbConfig.host}:${dbConfig.port}...`);

const pool = mysql.createPool(dbConfig);

// Immediate connection check
pool.query('SELECT 1').then(() => {
    console.log('✅ MySQL Database Connected Successfully');
}).catch(err => {
    console.error('❌ Database Connection Error:', err.message);
});

module.exports = pool;
