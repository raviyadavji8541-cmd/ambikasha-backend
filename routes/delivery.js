const express = require('express');
const router = express.Router();
const pool = require('../db');

// 1. REGISTER DELIVERY PARTNER
router.post('/register', async (req, res) => {
    const { full_name, phone_number, pincode } = req.body;

    try {
        const newPartner = await pool.query(
            `INSERT INTO delivery_partners (full_name, phone_number, pincode) 
             VALUES ($1, $2, $3) RETURNING *`,
            [full_name, phone_number, pincode]
        );

        res.status(201).json({
            message: 'Delivery Partner Successfully Register Ho Gaya!',
            partner: newPartner.rows[0]
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Partner registration failed' });
    }
});

// 2. ASSIGN ORDER TO DELIVERY PARTNER
router.post('/assign-dispatch', async (req, res) => {
    const { order_id, partner_id } = req.body;

    try {
        const dispatchRes = await pool.query(
            `INSERT INTO order_dispatches (order_id, partner_id, status) 
             VALUES ($1, $2, 'Assigned') RETURNING *`,
            [order_id, partner_id]
        );

        res.status(201).json({
            message: 'Order Successfully Delivery Partner Ko Assign Ho Gaya!',
            dispatch: dispatchRes.rows[0]
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Order dispatch assign nahi ho paya' });
    }
});

module.exports = router;