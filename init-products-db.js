const pool = require('./db');

async function createProductTables() {
    try {
        // Products Table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS products (
                product_id SERIAL PRIMARY KEY,
                vendor_id INT REFERENCES users(user_id),
                title VARCHAR(255) NOT NULL,
                description TEXT,
                price DECIMAL(10, 2) NOT NULL,
                stock_quantity INT DEFAULT 0,
                category VARCHAR(100),
                pincode VARCHAR(10) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        console.log('✅ Products Table Successfully Ban Gaya!');
        process.exit();
    } catch (err) {
        console.error('❌ Table banane mein error aaya:', err.message);
        process.exit(1);
    }
}

createProductTables();