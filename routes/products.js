const express = require('express');
const router = express.Router();
const pool = require('../db');

// 1. ADD NEW PRODUCT (Vendor API)
router.post('/add', async (req, res) => {
    const { vendor_id, title, description, price, stock_quantity, category, pincode } = req.body;

    try {
        const newProduct = await pool.query(
            `INSERT INTO products (vendor_id, title, description, price, stock_quantity, category, pincode) 
             VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
            [vendor_id, title, description, price, stock_quantity || 10, category, pincode]
        );

        res.status(201).json({
            message: 'Product Successfully Add Ho Gaya!',
            product: newProduct.rows[0]
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Product add nahi ho paya' });
    }
});

// 2. GET PRODUCTS BY PINCODE (Customer Home Screen API)
router.get('/list/:pincode', async (req, res) => {
    const { pincode } = req.params;

    try {
        const productsList = await pool.query(
            'SELECT * FROM products WHERE pincode = $1 AND stock_quantity > 0 ORDER BY created_at DESC',
            [pincode]
        );

        res.json({
            pincode: pincode,
            total_products: productsList.rows.length,
            products: productsList.rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Products fetch karne mein error aaya' });
    }
});

module.exports = router;