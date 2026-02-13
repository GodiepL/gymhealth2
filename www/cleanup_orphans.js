const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'gym_health.db');

async function cleanup() {
    console.log('Starting cleanup...');
    const SQL = await initSqlJs();

    if (!fs.existsSync(DB_PATH)) {
        console.error('Database file not found!');
        return;
    }

    const buffer = fs.readFileSync(DB_PATH);
    const db = new SQL.Database(buffer);

    // Count before
    const momentsBefore = db.exec('SELECT COUNT(*) as c FROM moments')[0].values[0][0];
    console.log(`Moments before: ${momentsBefore}`);

    // Delete orphaned moments
    console.log('Deleting orphaned moments...');
    db.run(`
        DELETE FROM moments 
        WHERE userId NOT IN (SELECT email FROM users) 
        AND userId NOT IN (SELECT id FROM users)
    `);

    // Count after
    const momentsAfter = db.exec('SELECT COUNT(*) as c FROM moments')[0].values[0][0];
    console.log(`Moments after: ${momentsAfter}`);
    console.log(`Removed: ${momentsBefore - momentsAfter} posts`);

    // Save
    const data = db.export();
    const outBuffer = Buffer.from(data);
    fs.writeFileSync(DB_PATH, outBuffer);
    console.log('Database saved.');
}

cleanup().catch(err => console.error(err));
