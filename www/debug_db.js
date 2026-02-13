const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'gym_health.db');

async function debugDB() {
    const SQL = await initSqlJs();
    if (!fs.existsSync(DB_PATH)) { console.log('No DB file'); return; }

    const buffer = fs.readFileSync(DB_PATH);
    const db = new SQL.Database(buffer);

    console.log('--- USERS ---');
    const users = db.exec('SELECT id, email, name FROM users')[0]?.values || [];
    users.forEach(u => console.log(`[USER] ID: ${u[0]}, Email: ${u[1]}, Name: ${u[2]}`));

    console.log('\n--- MOMENTS ---');
    const moments = db.exec('SELECT id, userId, username, caption FROM moments')[0]?.values || [];
    moments.forEach(m => {
        const userId = m[1];
        const userExists = users.some(u => u[0] === userId || u[1] === userId);
        console.log(`[POST] ID: ${m[0]}, UserId: ${userId}, Author: ${m[2]}, Exists: ${userExists}`);
    });
}

debugDB();
