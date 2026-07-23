const pool = require('./db');

// Midnight Profit Settlement System
async function runMidnightSettlement() {
    console.log('🔄 Midnight Profit Settlement Engine Start Ho Raha Hai...');

    try {
        // Daily Profit Rate Per Unit (e.g., ₹2.50 per unit)
        const DAILY_RATE_PER_UNIT = 2.50;

        // 1. Un Sabhi Customers Ko Fetch Karein Jinne Paas Growth Units Hain
        const walletsRes = await pool.query(
            'SELECT * FROM customer_growth_units WHERE total_units > 0'
        );

        if (walletsRes.rows.length === 0) {
            console.log('⚠️ Kisi customer ke paas active growth units nahi hain.');
            process.exit();
        }

        for (let wallet of walletsRes.rows) {
            const totalUnits = parseFloat(wallet.total_units);
            const totalDailyBonus = totalUnits * DAILY_RATE_PER_UNIT;

            // 50% Shopping Wallet Mein Aur 50% Bank Cash Balance Mein Split
            const shoppingShare = totalDailyBonus * 0.50;
            const bankCashShare = totalDailyBonus * 0.50;

            // Wallet Balances Update Karein
            await pool.query(
                `UPDATE customer_growth_units 
                 SET shopping_wallet_balance = shopping_wallet_balance + $1,
                     bank_cash_balance = bank_cash_balance + $2
                 WHERE customer_id = $3`,
                [shoppingShare, bankCashShare, wallet.customer_id]
            );

            console.log(`✅ Customer ID ${wallet.customer_id}: Total Bonus ₹${totalDailyBonus} (Shopping: ₹${shoppingShare}, Bank Cash: ₹${bankCashShare}) Credit Ho Gaya!`);
        }

        console.log('🎉 Midnight Settlement Successfully Complete Ho Gaya!');
        process.exit();
    } catch (err) {
        console.error('❌ Settlement Error:', err.message);
        process.exit(1);
    }
}

runMidnightSettlement();