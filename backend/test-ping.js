const mysql = require('mysql2/promise');
require('dotenv').config();

async function test() {
  console.log('Testing lazy connection via mysql2/promise...');
  try {
    const pool = mysql.createPool({
      host: '127.0.0.1',
      port: 3307,
      user: 'root',
      password: '',
      database: 'citycare_db'
    });
    console.log('Pool created, attempting first query...');
    const [rows] = await pool.query('SELECT 1 + 1 AS result');
    console.log('✅ Query success! Result:', rows[0].result);
    await pool.end();
  } catch (err) {
    console.error('❌ Lazy Query Failed!');
    console.error(err);
  }
}

test();
