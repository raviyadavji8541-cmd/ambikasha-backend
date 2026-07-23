const express = require('express');
const router = express.Router();
const pool = require('../db');

// 1. PLACE ORDER & CREDIT GROWTH UNITS
router.post('/place-order', async (req, res) => {
    const { customer_id, total_amount } = req.body;

    try {
        const orderCode = 'ORD-' + Math.floor(100000 + Math.random() * 900000);

        // Order Save
        const orderRes = await pool.query(
            'INSERT INTO orders (order_code, customer_id, total_amount) VALUES ($1, $2, $3) RETURNING *',
            [orderCode, customer_id, total_amount]
        );

        // Growth Units Calculate
        const earnedUnits = parseFloat(total_amount) / 100;

        // Credit to Growth Wallet
        await pool.query(
            'UPDATE customer_growth_units SET total_units = total_units + $1 WHERE customer_id = $2',
            [earnedUnits, customer_id]
        );

        res.status(201).json({
            message: 'Order Successfully Place Ho Gaya!',
            order: orderRes.rows[0],
            units_earned: earnedUnits
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Order processing failed' });
    }
});

// 2. GET CUSTOMER WALLET BALANCE API
router.get('/wallet/:customer_id', async (req, res) => {
    const { customer_id } = req.params;

    try {
        const walletRes = await pool.query(
            'SELECT * FROM customer_growth_units WHERE customer_id = $1',
            [customer_id]
        );

        if (walletRes.rows.length === 0) {
            return res.status(404).json({ error: 'Wallet nahi mila' });
        }

        res.json({
            wallet: walletRes.rows[0]
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Wallet details nahi mil payi' });
    }
});

module.exports = router;