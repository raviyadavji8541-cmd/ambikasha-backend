const pool = require('./db');

async function createDeliveryTables() {
    try {
        // Delivery Partners Table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS delivery_partners (
                partner_id SERIAL PRIMARY KEY,
                full_name VARCHAR(100) NOT NULL,
                phone_number VARCHAR(15) UNIQUE NOT NULL,
                pincode VARCHAR(10) NOT NULL,
                is_available BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        // Order Dispatches Table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS order_dispatches (
                dispatch_id SERIAL PRIMARY KEY,
                order_id INT REFERENCES orders(order_id),
                partner_id INT REFERENCES delivery_partners(partner_id),
                status VARCHAR(50) DEFAULT 'Assigned',
                dispatched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        console.log('✅ Delivery & Dispatch Tables Successfully Ban Gaye!');
        process.exit();
    } catch (err) {
        console.error('❌ Delivery Tables banane mein error aaya:', err.message);
        process.exit(1);
    }
}

createDeliveryTables();