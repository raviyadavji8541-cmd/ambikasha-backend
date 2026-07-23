const express = require('express');
const router = express.Router();
const pool = require('../db');

// 1. ADMIN ANALYTICS & OVERVIEW API
router.get('/dashboard-stats', async (req, res) => {
    try {
        // Total Users Count
        const usersCount = await pool.query('SELECT COUNT(*) FROM users');
        
        // Total Orders Count & Revenue
        const ordersStats = await pool.query(
            'SELECT COUNT(*) as total_orders, COALESCE(SUM(total_amount), 0) as total_revenue FROM orders'
        );

        // Total Growth Units Issued
        const unitsStats = await pool.query(
            'SELECT COALESCE(SUM(total_units), 0) as total_units_issued FROM customer_growth_units'
        );

        // Total Products Count
        const productsCount = await pool.query('SELECT COUNT(*) FROM products');

        res.json({
            stats: {
                total_users: parseInt(usersCount.rows[0].count),
                total_orders: parseInt(ordersStats.rows[0].total_orders),
                total_revenue: parseFloat(ordersStats.rows[0].total_revenue),
                total_growth_units_issued: parseFloat(unitsStats.rows[0].total_units_issued),
                total_products: parseInt(productsCount.rows[0].count)
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Admin stats fetch karne mein issue aaya' });
    }
});

module.exports = router;
const { exec } = require('child_process');

// External Cron Trigger API Endpoint
router.get('/run-settlement', (req, res) => {
    console.log('🌙 External Cron Triggered! Starting Daily Profit Settlement...');

    exec('node settlement-engine.js', (error, stdout, stderr) => {
        if (error) {
            console.error(`❌ Cron Execution Error: ${error.message}`);
            return res.status(500).json({ error: error.message });
        }
        console.log(`✅ Settlement Output:\n${stdout}`);
        res.json({ message: 'Settlement completed successfully!', output: stdout });
    });
});