const fetch = require('node-fetch'); // Assuming node-fetch is available, or use built-in if node 18+

async function testSearch() {
    try {
        const q = 'test';
        const currentUserId = 'test@example.com';
        const url = `/api/users/search?q=${q}&currentUserId=${currentUserId}`;

        console.log(`Fetching ${url}...`);
        const res = await fetch(url);
        console.log(`Status: ${res.status}`);

        const text = await res.text();
        console.log(`Response: ${text}`);

        try {
            const json = JSON.parse(text);
            console.log('Parsed JSON:', json);
        } catch (e) {
            console.log('Not JSON');
        }

    } catch (err) {
        console.error(err);
    }
}

testSearch();
