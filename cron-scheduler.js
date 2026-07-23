const cron = require('node-cron');
const { exec } = require('child_process');

console.log('⏰ Ambikasha Cron Scheduler Active! Daily 12:00 AM Settlement Enabled.');

// Har raat 12:00 AM (0 0 * * *) par settlement script run hogi
cron.schedule('0 0 * * *', () => {
    console.log('🌙 Midnight Reached! Starting Daily Profit Settlement...');

    exec('node settlement-engine.js', (error, stdout, stderr) => {
        if (error) {
            console.error(`❌ Cron Execution Error: ${error.message}`);
            return;
        }
        if (stderr) {
            console.error(`⚠️ Cron Warning: ${stderr}`);
            return;
        }
        console.log(`✅ Settlement Output:\n${stdout}`);
    });
});