const express = require('express');
const cors = require('cors');
const pool = require('./db');
const authRoutes = require('./routes/auth');
const orderRoutes = require('./routes/orders');
const productRoutes = require('./routes/products');
const deliveryRoutes = require('./routes/delivery');
const adminRoutes = require('./routes/admin'); // Admin route import

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/products', productRoutes);
app.use('/api/delivery', deliveryRoutes);
app.use('/api/admin', adminRoutes); // Admin route active

app.get('/', (req, res) => {
    res.send('🚀 Ambikasha Ecom Backend Engine Active!');
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🌐 Server running on http://localhost:${PORT}`);
});