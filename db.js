const { Pool } = require('pg');

// PostgreSQL Database Connection Config
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: '8541', // IMPORTANT: Yahan wahi password likhein jo PostgreSQL install karte waqt rakha tha
    port: 5432,
});

pool.on('connect', () => {
    console.log('✅ PostgreSQL Database se Connection Ho Gaya!');
});

module.exports = pool;
