const pool = require('./db');

async function createTables() {
    try {
        // 1. Users Table (Customer, Merchant, Warehouse, Distributor, Depot)
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                user_id SERIAL PRIMARY KEY,
                full_name VARCHAR(100) NOT NULL,
                phone_number VARCHAR(15) UNIQUE NOT NULL,
                password_hash VARCHAR(255) NOT NULL,
                role VARCHAR(20) DEFAULT 'customer',
                pincode VARCHAR(10) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        // 2. Customer Growth Wallet Table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS customer_growth_units (
                unit_id SERIAL PRIMARY KEY,
                customer_id INT REFERENCES users(user_id) UNIQUE,
                total_units DECIMAL(12, 4) DEFAULT 0.0000,
                shopping_wallet_balance DECIMAL(12, 2) DEFAULT 0.00,
                bank_cash_balance DECIMAL(12, 2) DEFAULT 0.00
            );
        `);

        // 3. Orders Table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS orders (
                order_id SERIAL PRIMARY KEY,
                order_code VARCHAR(20) UNIQUE NOT NULL,
                customer_id INT REFERENCES users(user_id),
                total_amount DECIMAL(12, 2) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        console.log('✅ Saare Tables Successfully Ban Gaye Hain!');
        process.exit();
    } catch (err) {
        console.error('❌ Table banane mein error aaya:', err.message);
        process.exit(1);
    }
}

createTables();
