const express = require('express');
const router = express.Router();
const pool = require('../db');

// 1. REGISTER API (Customer / Merchant / Partner)
router.post('/register', async (req, res) => {
    const { full_name, phone_number, password, role, pincode } = req.body;

    try {
        // Check if user already exists
        const userCheck = await pool.query('SELECT * FROM users WHERE phone_number = $1', [phone_number]);
        if (userCheck.rows.length > 0) {
            return res.status(400).json({ error: 'Is mobile number se account pehle se bana hua hai!' });
        }

        // Insert New User
        const newUser = await pool.query(
            'INSERT INTO users (full_name, phone_number, password_hash, role, pincode) VALUES ($1, $2, $3, $4, $5) RETURNING user_id, full_name, role, pincode',
            [full_name, phone_number, password, role || 'customer', pincode]
        );

        const userId = newUser.rows[0].user_id;

        // Initialize Growth Wallet for Customer
        if (role === 'customer' || !role) {
            await pool.query('INSERT INTO customer_growth_units (customer_id) VALUES ($1)', [userId]);
        }

        res.status(201).json({ message: 'Account Successfully Ban Gaya!', user: newUser.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server/Database Error' });
    }
});

// 2. LOGIN API
router.post('/login', async (req, res) => {
    const { phone_number, password } = req.body;

    try {
        const userRes = await pool.query('SELECT * FROM users WHERE phone_number = $1', [phone_number]);
        if (userRes.rows.length === 0) {
            return res.status(404).json({ error: 'User nahi mila!' });
        }

        const user = userRes.rows[0];
        if (user.password_hash !== password) {
            return res.status(400).json({ error: 'Galat Password!' });
        }

        res.json({
            message: 'Login Successful!',
            user: { id: user.user_id, name: user.full_name, role: user.role, pincode: user.pincode }
        });
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
});

module.exports = router;