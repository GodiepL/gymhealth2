// DEBUG: List all users (for troubleshooting only, remove in production!)
app.get('/api/debug/users', (req, res) => {
    try {
        const users = queryAll('SELECT id, name, email, isAdmin FROM users');
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
require('dotenv').config();
const express = require('express');
const initSqlJs = require('sql.js');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Enhanced CORS logging
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', req.headers.origin || '*');
    res.header('Access-Control-Allow-Credentials', 'true');
    res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    if (req.method === 'OPTIONS') {
        console.log('CORS preflight request from:', req.headers.origin);
        return res.sendStatus(200);
    }
    next();
});
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '50mb' }));
app.use(express.static(__dirname));

let db;
const DB_PATH = path.join(__dirname, 'gym_health.db');

async function initDB() {
    const SQL = await initSqlJs();

    // Load existing database or create new one
    if (fs.existsSync(DB_PATH)) {
        const buffer = fs.readFileSync(DB_PATH);
        db = new SQL.Database(buffer);
    } else {
        db = new SQL.Database();
    }

    // Initialize tables
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            name TEXT,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            title TEXT,
            phone TEXT,
            location TEXT,
            memberSince TEXT,
            streak INTEGER DEFAULT 1,
            lastLoginDate TEXT,
            gender TEXT,
            birthday TEXT,
            age TEXT,
            height TEXT,
            weight TEXT,
            avatar TEXT,
            isAdmin INTEGER DEFAULT 0,
            lastActive INTEGER,
            countryCode TEXT,
            goal TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS workouts (
            id INTEGER PRIMARY KEY,
            userId TEXT,
            date TEXT,
            timestamp TEXT,
            type TEXT,
            name TEXT,
            sets INTEGER,
            reps INTEGER,
            weight REAL,
            calories REAL,
            duration INTEGER,
            distance REAL
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS foods (
            id INTEGER PRIMARY KEY,
            userId TEXT,
            date TEXT,
            timestamp TEXT,
            name TEXT,
            mass REAL,
            calories REAL,
            protein REAL
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS moments (
            id TEXT PRIMARY KEY,
            userId TEXT,
            username TEXT,
            avatar TEXT,
            media TEXT,
            mediaType TEXT,
            caption TEXT,
            timestamp TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS likes (
            postId TEXT,
            userId TEXT,
            PRIMARY KEY (postId, userId)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS comments (
            id TEXT PRIMARY KEY,
            postId TEXT,
            userId TEXT,
            username TEXT,
            avatar TEXT,
            text TEXT,
            timestamp TEXT
        )
    `);

    // Friends system tables
    db.run(`
        CREATE TABLE IF NOT EXISTS friends (
            id TEXT PRIMARY KEY,
            userId TEXT,
            friendId TEXT,
            status TEXT DEFAULT 'pending',
            timestamp TEXT,
            UNIQUE(userId, friendId)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS messages (
            id TEXT PRIMARY KEY,
            senderId TEXT,
            receiverId TEXT,
            text TEXT,
            timestamp TEXT,
            read INTEGER DEFAULT 0
        )
    `);

    // Instagram-like features
    db.run(`
        CREATE TABLE IF NOT EXISTS stories (
            id TEXT PRIMARY KEY,
            userId TEXT,
            username TEXT,
            avatar TEXT,
            media TEXT,
            mediaType TEXT,
            caption TEXT,
            timestamp TEXT,
            expiresAt TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS saved_posts (
            id TEXT PRIMARY KEY,
            userId TEXT,
            postId TEXT,
            timestamp TEXT,
            UNIQUE(userId, postId)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS hashtags (
            id TEXT PRIMARY KEY,
            tag TEXT UNIQUE,
            postId TEXT,
            timestamp TEXT
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS reactions (
            id TEXT PRIMARY KEY,
            postId TEXT,
            userId TEXT,
            emoji TEXT,
            timestamp TEXT,
            UNIQUE(postId, userId)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS post_views (
            id TEXT PRIMARY KEY,
            postId TEXT,
            userId TEXT,
            timestamp TEXT,
            UNIQUE(postId, userId)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS followers (
            id TEXT PRIMARY KEY,
            userId TEXT,
            followerId TEXT,
            timestamp TEXT,
            UNIQUE(userId, followerId)
        )
    `);

    saveDB();
    console.log('SQLite database initialized');
}

function saveDB() {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(DB_PATH, buffer);
}

function queryAll(sql, params = []) {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const results = [];
    while (stmt.step()) {
        results.push(stmt.getAsObject());
    }
    stmt.free();
    return results;
}

function queryOne(sql, params = []) {
    const results = queryAll(sql, params);
    return results.length > 0 ? results[0] : null;
}

function runQuery(sql, params = []) {
    db.run(sql, params);
    saveDB();
}

// --- Auth Routes ---
app.post('/api/signup', (req, res) => {
    try {
        const user = req.body;
        const id = user.id || Date.now().toString();
        const now = new Date().toISOString().split('T')[0];

        runQuery(
            'INSERT INTO users (id, name, email, password, title, phone, location, memberSince, streak, lastLoginDate, gender, birthday, age, height, weight, avatar, countryCode, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [
                id,
                user.name || '',
                user.email,
                user.password,
                user.title || '',
                user.phone || '',
                user.location || '',
                user.memberSince || now,
                user.streak || 1,
                user.lastLoginDate || now,
                user.gender || '',
                user.birthday || '',
                user.age || '',
                user.height || '',
                user.weight || '',
                user.avatar || '',
                user.countryCode || 'US',
                user.goal || ''
            ]
        );
        res.json({ success: true, user: { ...user, id } });
    } catch (err) {
        console.error('Signup error:', err);
        res.status(500).json({ error: err.message || 'Internal Server Error' });
    }
});

app.post('/api/login', (req, res) => {
    try {
        const { email, password } = req.body;
        const user = queryOne('SELECT * FROM users WHERE email = ? AND password = ?', [email, password]);
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });

        if (user.email === 'roylee3769@gmail.com' && !user.isAdmin) {
            runQuery('UPDATE users SET isAdmin = 1 WHERE email = ?', [email]);
            user.isAdmin = 1;
        }
        res.json({ success: true, user });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: err.message || 'Internal Server Error' });
    }
});

app.post('/api/update-user', (req, res) => {
    try {
        const { email, updates } = req.body;
        console.log('Update user request:', { email, updates });

        if (!email) {
            return res.status(400).json({ error: 'Email is required' });
        }

        const keys = Object.keys(updates);
        if (keys.length === 0) {
            return res.json({ success: true, message: 'No updates to apply' });
        }

        const values = Object.values(updates);
        const setClause = keys.map(k => `${k} = ?`).join(', ');
        runQuery(`UPDATE users SET ${setClause} WHERE email = ?`, [...values, email]);

        // Verify update
        const updatedUser = queryOne('SELECT * FROM users WHERE email = ?', [email]);
        console.log('User updated successfully:', updatedUser ? 'YES' : 'NO');

        res.json({ success: true, user: updatedUser });
    } catch (err) {
        console.error('Update user error:', err);
        res.status(500).json({ error: err.message || 'Internal Server Error' });
    }
});

// --- Workout Routes ---
app.post('/api/workouts', (req, res) => {
    try {
        const workout = req.body;
        const id = workout.id || Date.now();
        const now = new Date().toISOString();
        const timestamp = workout.timestamp || now.slice(0, 19).replace('T', ' ');

        runQuery(
            'INSERT INTO workouts (id, userId, date, timestamp, type, name, sets, reps, weight, calories, duration, distance) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [id, workout.userId, workout.date || now.split('T')[0], timestamp, workout.type || '', workout.name || '', workout.sets || 0, workout.reps || 0, workout.weight || 0, workout.calories || 0, workout.duration || 0, workout.distance || 0]
        );
        res.json({ success: true, id });
    } catch (err) {
        console.error('Add workout error:', err);
        res.status(500).json({ error: 'Database error: ' + err.message });
    }
});

app.get('/api/workouts/:userId', (req, res) => {
    try {
        const { date } = req.query;
        let query = 'SELECT * FROM workouts WHERE userId = ?';
        let params = [req.params.userId];
        if (date) {
            query += ' AND date = ?';
            params.push(date);
        }
        const rows = queryAll(query, params);
        res.json(rows);
    } catch (err) {
        console.error('Get workouts error:', err);
        res.status(500).json({ error: err.message || 'Internal Server Error' });
    }
});

app.delete('/api/workouts/:id', (req, res) => {
    try {
        runQuery('DELETE FROM workouts WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        console.error('Delete workout error:', err);
        res.status(500).json({ error: err.message || 'Internal Server Error' });
    }
});

// --- Food Routes ---
app.post('/api/foods', (req, res) => {
    try {
        const food = req.body;
        const id = food.id || Date.now();
        const now = new Date().toISOString();
        const timestamp = food.timestamp || now.slice(0, 19).replace('T', ' ');

        runQuery(
            'INSERT INTO foods (id, userId, date, timestamp, name, mass, calories, protein) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [id, food.userId, food.date || now.split('T')[0], timestamp, food.name || '', food.mass || 0, food.calories || 0, food.protein || 0]
        );
        res.json({ success: true, id });
    } catch (err) {
        console.error('Add food error:', err);
        res.status(500).json({ error: 'Database error: ' + err.message });
    }
});

app.get('/api/foods/:userId', (req, res) => {
    try {
        const { date } = req.query;
        let query = 'SELECT * FROM foods WHERE userId = ?';
        let params = [req.params.userId];
        if (date) {
            query += ' AND date = ?';
            params.push(date);
        }
        const rows = queryAll(query, params);
        res.json(rows);
    } catch (err) {
        console.error('Get foods error:', err);
        res.status(500).json({ error: err.message || 'Internal Server Error' });
    }
});

app.delete('/api/foods/:id', (req, res) => {
    try {
        runQuery('DELETE FROM foods WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        console.error('Delete food error:', err);
        res.status(500).json({ error: err.message || 'Internal Server Error' });
    }
});

// --- Moments Routes ---
app.post('/api/moments', (req, res) => {
    try {
        const post = req.body;
        const id = post.id || 'moment_' + Date.now();
        const now = new Date().toISOString();
        const timestamp = post.timestamp || now;

        runQuery(
            'INSERT INTO moments (id, userId, username, avatar, media, mediaType, caption, timestamp) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [id, post.userId, post.username || '', post.avatar || '', post.media || '', post.mediaType || '', post.caption || '', timestamp]
        );
        res.json({ success: true, id });
    } catch (err) {
        console.error('Add moment error:', err);
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/moments', (req, res) => {
    try {
        // Only fetch moments where the user still exists (match by ID or Email)
        const posts = queryAll('SELECT m.* FROM moments m JOIN users u ON (m.userId = u.id OR m.userId = u.email) ORDER BY m.timestamp DESC');
        for (let post of posts) {
            // Likes
            const likes = queryAll('SELECT userId FROM likes WHERE postId = ?', [post.id]);
            post.likes = likes.map(l => l.userId);
            post.likeUsers = likes.map(l => {
                const user = queryOne('SELECT name, email FROM users WHERE email = ? OR id = ?', [l.userId, l.userId]);
                return { userId: l.userId, name: user ? user.name : l.userId };
            });

            // Comments
            const comments = queryAll('SELECT * FROM comments WHERE postId = ?', [post.id]);
            post.comments = comments;

            // Reactions (emoji)
            const reactions = queryAll('SELECT emoji, COUNT(*) as count FROM reactions WHERE postId = ? GROUP BY emoji', [post.id]);
            post.reactions = reactions;

            // Views count
            const viewCount = queryOne('SELECT COUNT(*) as count FROM post_views WHERE postId = ?', [post.id]);
            post.views = viewCount?.count || 0;

            // Hashtags
            const hashtags = queryAll('SELECT tag FROM hashtags WHERE postId = ?', [post.id]);
            post.hashtags = hashtags.map(h => h.tag);

            // Save status for current user
            post.savedCount = queryOne('SELECT COUNT(*) as count FROM saved_posts WHERE postId = ?', [post.id])?.count || 0;
        }
        res.json(posts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/moments/:id', (req, res) => {
    try {
        // Delete all related data
        runQuery('DELETE FROM comments WHERE postId = ?', [req.params.id]);
        runQuery('DELETE FROM likes WHERE postId = ?', [req.params.id]);
        runQuery('DELETE FROM reactions WHERE postId = ?', [req.params.id]);
        runQuery('DELETE FROM saved_posts WHERE postId = ?', [req.params.id]);
        runQuery('DELETE FROM hashtags WHERE postId = ?', [req.params.id]);
        runQuery('DELETE FROM post_views WHERE postId = ?', [req.params.id]);
        runQuery('DELETE FROM moments WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/moments/:id', (req, res) => {
    try {
        const { caption } = req.body;
        runQuery('UPDATE moments SET caption = ? WHERE id = ?', [caption, req.params.id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/moments/:id/like', (req, res) => {
    try {
        const { userId } = req.body;
        const existing = queryOne('SELECT * FROM likes WHERE postId = ? AND userId = ?', [req.params.id, userId]);
        if (existing) {
            runQuery('DELETE FROM likes WHERE postId = ? AND userId = ?', [req.params.id, userId]);
        } else {
            runQuery('INSERT INTO likes (postId, userId) VALUES (?, ?)', [req.params.id, userId]);
        }
        const likes = queryAll('SELECT userId FROM likes WHERE postId = ?', [req.params.id]);
        res.json(likes.map(l => l.userId));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/moments/:id/comment', (req, res) => {
    try {
        const comment = req.body;
        const id = comment.id || 'cmt_' + Date.now();
        const now = new Date().toISOString();
        const timestamp = comment.timestamp || now;

        runQuery(
            'INSERT INTO comments (id, postId, userId, username, avatar, text, timestamp) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [id, req.params.id, comment.userId, comment.username || '', comment.avatar || '', comment.text, timestamp]
        );
        res.json({ ...comment, id, timestamp });
    } catch (err) {
        console.error('Add comment error:', err);
        res.status(500).json({ error: err.message });
    }
});

// === INSTAGRAM-LIKE FEATURES ===

// Stories - temporary posts (24 hours)
app.post('/api/stories', (req, res) => {
    try {
        const story = req.body;
        const id = story.id || 'story_' + Date.now();
        const now = new Date().toISOString();
        const timestamp = story.timestamp || now;
        const expiresAt = story.expiresAt || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

        runQuery(
            'INSERT INTO stories (id, userId, username, avatar, media, mediaType, caption, timestamp, expiresAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [id, story.userId, story.username || '', story.avatar || '', story.media || '', story.mediaType || '', story.caption || '', timestamp, expiresAt]
        );
        res.json({ success: true, id });
    } catch (err) {
        console.error('Add story error:', err);
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/stories', (req, res) => {
    try {
        const now = new Date().toISOString();
        const stories = queryAll('SELECT * FROM stories WHERE expiresAt > ? ORDER BY timestamp DESC', [now]);
        res.json(stories);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/stories/:id', (req, res) => {
    try {
        runQuery('DELETE FROM stories WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Save/Bookmark posts
app.post('/api/moments/:id/save', (req, res) => {
    try {
        const { userId } = req.body;
        const existing = queryOne('SELECT * FROM saved_posts WHERE postId = ? AND userId = ?', [req.params.id, userId]);
        if (existing) {
            runQuery('DELETE FROM saved_posts WHERE postId = ? AND userId = ?', [req.params.id, userId]);
            res.json({ saved: false });
        } else {
            const id = 'save_' + Date.now();
            runQuery(
                'INSERT INTO saved_posts (id, userId, postId, timestamp) VALUES (?, ?, ?, ?)',
                [id, userId, req.params.id, new Date().toISOString()]
            );
            res.json({ saved: true });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/moments/:userId/saved', (req, res) => {
    try {
        const saved = queryAll(
            'SELECT m.* FROM moments m JOIN saved_posts s ON m.id = s.postId WHERE s.userId = ? ORDER BY s.timestamp DESC',
            [req.params.userId]
        );
        res.json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Hashtags - search by hashtag
app.post('/api/hashtags', (req, res) => {
    try {
        const { postId, tags } = req.body;
        tags.forEach(tag => {
            const cleanTag = tag.toLowerCase().replace(/^#/, '');
            const id = 'tag_' + Date.now() + Math.random();
            runQuery(
                'INSERT INTO hashtags (id, tag, postId, timestamp) VALUES (?, ?, ?, ?)',
                [id, cleanTag, postId, new Date().toISOString()]
            );
        });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/hashtags/:tag', (req, res) => {
    try {
        const tag = req.params.tag.toLowerCase().replace(/^#/, '');
        const hashtags = queryAll(
            'SELECT DISTINCT m.* FROM moments m JOIN hashtags h ON m.id = h.postId JOIN users u ON (m.userId = u.id OR m.userId = u.email) WHERE h.tag = ? ORDER BY m.timestamp DESC',
            [tag]
        );
        res.json(hashtags);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Emoji Reactions (instead of just likes)
app.post('/api/moments/:id/react', (req, res) => {
    try {
        const { userId, emoji } = req.body;
        const existing = queryOne('SELECT * FROM reactions WHERE postId = ? AND userId = ?', [req.params.id, userId]);
        if (existing) {
            runQuery('UPDATE reactions SET emoji = ? WHERE postId = ? AND userId = ?', [emoji, req.params.id, userId]);
        } else {
            const id = 'react_' + Date.now();
            runQuery(
                'INSERT INTO reactions (id, postId, userId, emoji, timestamp) VALUES (?, ?, ?, ?, ?)',
                [id, req.params.id, userId, emoji, new Date().toISOString()]
            );
        }
        const reactions = queryAll('SELECT emoji, COUNT(*) as count FROM reactions WHERE postId = ? GROUP BY emoji', [req.params.id]);
        res.json(reactions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/moments/:id/reactions', (req, res) => {
    try {
        const reactions = queryAll('SELECT * FROM reactions WHERE postId = ? ORDER BY timestamp DESC', [req.params.id]);
        res.json(reactions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Post views
app.post('/api/moments/:id/view', (req, res) => {
    try {
        const { userId } = req.body;
        const existing = queryOne('SELECT * FROM post_views WHERE postId = ? AND userId = ?', [req.params.id, userId]);
        if (!existing) {
            const id = 'view_' + Date.now();
            runQuery(
                'INSERT INTO post_views (id, postId, userId, timestamp) VALUES (?, ?, ?, ?)',
                [id, req.params.id, userId, new Date().toISOString()]
            );
        }
        const viewCount = queryOne('SELECT COUNT(*) as count FROM post_views WHERE postId = ?', [req.params.id]);
        res.json({ views: viewCount.count || 0 });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- Friends Routes ---
// Search users
app.get('/api/users/search', (req, res) => {
    try {
        const { q, currentUserId } = req.query;
        if (!q) return res.json([]);
        const users = queryAll(
            `SELECT id, name, email, avatar, lastActive FROM users 
             WHERE (name LIKE ? OR email LIKE ?) AND email != ?`,
            [`%${q}%`, `%${q}%`, currentUserId]
        );
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// === PUBLIC PROFILE FEATURES ===

// Get user's public profile
app.get('/api/users/:userEmail', (req, res) => {
    try {
        const user = queryOne(
            'SELECT id, name, email, avatar, title, location, memberSince, goal, gender FROM users WHERE email = ? OR id = ?',
            [req.params.userEmail, req.params.userEmail]
        );
        if (!user) return res.status(404).json({ error: 'User not found' });

        // Get user stats
        const postCount = queryOne('SELECT COUNT(*) as count FROM moments WHERE userId = ?', [req.params.userEmail])?.count || 0;
        const followerCount = queryOne('SELECT COUNT(*) as count FROM followers WHERE userId = ?', [req.params.userEmail])?.count || 0;
        const followingCount = queryOne('SELECT COUNT(*) as count FROM followers WHERE followerId = ?', [req.params.userEmail])?.count || 0;

        res.json({
            ...user,
            stats: {
                posts: postCount,
                followers: followerCount,
                following: followingCount
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get user's posts/moments
app.get('/api/users/:userEmail/posts', (req, res) => {
    try {
        const posts = queryAll(
            'SELECT * FROM moments WHERE userId = ? ORDER BY timestamp DESC',
            [req.params.userEmail]
        );

        // Enrich with engagement data
        for (let post of posts) {
            const likes = queryAll('SELECT userId FROM likes WHERE postId = ?', [post.id]);
            post.likes = likes.map(l => l.userId);
            post.likeCount = likes.length;

            const comments = queryAll('SELECT * FROM comments WHERE postId = ?', [post.id]);
            post.comments = comments;
            post.commentCount = comments.length;

            const reactions = queryAll('SELECT emoji, COUNT(*) as count FROM reactions WHERE postId = ? GROUP BY emoji', [post.id]);
            post.reactions = reactions;

            const viewCount = queryOne('SELECT COUNT(*) as count FROM post_views WHERE postId = ?', [post.id]);
            post.views = viewCount?.count || 0;

            const hashtags = queryAll('SELECT tag FROM hashtags WHERE postId = ?', [post.id]);
            post.hashtags = hashtags.map(h => h.tag);
        }

        res.json(posts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Follow/Unfollow user
app.post('/api/users/:userEmail/follow', (req, res) => {
    try {
        const { currentUserId } = req.body;
        const existing = queryOne(
            'SELECT * FROM followers WHERE userId = ? AND followerId = ?',
            [req.params.userEmail, currentUserId]
        );

        if (existing) {
            // Unfollow
            runQuery('DELETE FROM followers WHERE userId = ? AND followerId = ?', [req.params.userEmail, currentUserId]);
            res.json({ following: false });
        } else {
            // Follow
            const id = 'follow_' + Date.now();
            runQuery(
                'INSERT INTO followers (id, userId, followerId, timestamp) VALUES (?, ?, ?, ?)',
                [id, req.params.userEmail, currentUserId, new Date().toISOString()]
            );
            res.json({ following: true });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get user's followers list
app.get('/api/users/:userEmail/followers', (req, res) => {
    try {
        const followers = queryAll(
            `SELECT u.id, u.name, u.email, u.avatar FROM followers f 
             JOIN users u ON f.followerId = u.email OR f.followerId = u.id 
             WHERE f.userId = ? ORDER BY f.timestamp DESC`,
            [req.params.userEmail]
        );
        res.json(followers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get user's following list
app.get('/api/users/:userEmail/following', (req, res) => {
    try {
        const following = queryAll(
            `SELECT u.id, u.name, u.email, u.avatar FROM followers f 
             JOIN users u ON f.userId = u.email OR f.userId = u.id 
             WHERE f.followerId = ? ORDER BY f.timestamp DESC`,
            [req.params.userEmail]
        );
        res.json(following);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get user's stats
app.get('/api/users/:userEmail/stats', (req, res) => {
    try {
        const user = queryOne('SELECT email FROM users WHERE email = ? OR id = ?', [req.params.userEmail, req.params.userEmail]);
        if (!user) return res.status(404).json({ error: 'User not found' });

        const postCount = queryOne('SELECT COUNT(*) as count FROM moments WHERE userId = ?', [req.params.userEmail])?.count || 0;
        const totalLikes = queryOne('SELECT COUNT(*) as count FROM likes l JOIN moments m ON l.postId = m.id WHERE m.userId = ?', [req.params.userEmail])?.count || 0;
        const totalComments = queryOne('SELECT COUNT(*) as count FROM comments c JOIN moments m ON c.postId = m.id WHERE m.userId = ?', [req.params.userEmail])?.count || 0;
        const followerCount = queryOne('SELECT COUNT(*) as count FROM followers WHERE userId = ?', [req.params.userEmail])?.count || 0;
        const followingCount = queryOne('SELECT COUNT(*) as count FROM followers WHERE followerId = ?', [req.params.userEmail])?.count || 0;
        const totalViews = queryOne('SELECT COUNT(*) as count FROM post_views pv JOIN moments m ON pv.postId = m.id WHERE m.userId = ?', [req.params.userEmail])?.count || 0;

        res.json({
            posts: postCount,
            followers: followerCount,
            following: followingCount,
            totalLikes,
            totalComments,
            totalViews,
            avgLikesPerPost: postCount > 0 ? Math.round(totalLikes / postCount) : 0,
            avgViewsPerPost: postCount > 0 ? Math.round(totalViews / postCount) : 0
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin routes
app.get('/api/admin/users', (req, res) => {
    try {
        const rows = queryAll('SELECT id, name, email, title, lastActive, isAdmin FROM users');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/admin/users/:email', (req, res) => {
    try {
        const email = req.params.email;

        // Cascade delete all related data
        runQuery('DELETE FROM moments WHERE userId = ?', [email]);
        runQuery('DELETE FROM workouts WHERE userId = ?', [email]);
        runQuery('DELETE FROM foods WHERE userId = ?', [email]);
        runQuery('DELETE FROM stories WHERE userId = ?', [email]);

        // Social
        runQuery('DELETE FROM friends WHERE userId = ? OR friendId = ?', [email, email]);
        runQuery('DELETE FROM followers WHERE userId = ? OR followerId = ?', [email, email]);
        runQuery('DELETE FROM messages WHERE senderId = ? OR receiverId = ?', [email, email]);

        // Interactions
        runQuery('DELETE FROM likes WHERE userId = ?', [email]);
        runQuery('DELETE FROM comments WHERE userId = ?', [email]);
        runQuery('DELETE FROM reactions WHERE userId = ?', [email]);
        runQuery('DELETE FROM saved_posts WHERE userId = ?', [email]);
        runQuery('DELETE FROM post_views WHERE userId = ?', [email]);

        // Finally delete user
        runQuery('DELETE FROM users WHERE email = ?', [email]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/admin/users/:email', (req, res) => {
    try {
        const user = queryOne('SELECT * FROM users WHERE email = ?', [req.params.email]);
        const workouts = queryAll('SELECT * FROM workouts WHERE userId = ?', [req.params.email]);
        const foods = queryAll('SELECT * FROM foods WHERE userId = ?', [req.params.email]);
        res.json({ user, workouts, foods });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/admin/users/:email', (req, res) => {
    try {
        const updates = req.body;
        const keys = Object.keys(updates);
        const values = Object.values(updates);
        const setClause = keys.map(k => `${k} = ?`).join(', ');
        runQuery(`UPDATE users SET ${setClause} WHERE email = ?`, [...values, req.params.email]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/heartbeat', (req, res) => {
    try {
        const { email } = req.body;
        runQuery('UPDATE users SET lastActive = ? WHERE email = ?', [Date.now(), email]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Explore feed - discover posts (hashtags + recommended)
app.get('/api/explore', (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 20;
        // Get popular hashtags and their posts
        const popularPosts = queryAll(
            'SELECT DISTINCT m.*, COUNT(l.userId) as likeCount FROM moments m JOIN users u ON (m.userId = u.id OR m.userId = u.email) LEFT JOIN likes l ON m.id = l.postId GROUP BY m.id ORDER BY m.timestamp DESC LIMIT ?',
            [limit]
        );
        res.json(popularPosts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get friends list
app.get('/api/friends/:userId', (req, res) => {
    try {
        const userId = req.params.userId;
        const friends = queryAll(`
            SELECT u.id, u.name, u.email, u.avatar, u.lastActive, f.status
            FROM friends f
            JOIN users u ON (f.friendId = u.email OR f.friendId = u.id)
            WHERE f.userId = ? AND f.status = 'accepted'
        `, [userId]);
        const friends2 = queryAll(`
            SELECT u.id, u.name, u.email, u.avatar, u.lastActive, f.status
            FROM friends f
            JOIN users u ON (f.userId = u.email OR f.userId = u.id)
            WHERE f.friendId = ? AND f.status = 'accepted'
        `, [userId]);
        res.json([...friends, ...friends2]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get friend requests
app.get('/api/friends/requests/:userId', (req, res) => {
    try {
        const userId = req.params.userId;
        const requests = queryAll(`
            SELECT u.id, u.name, u.email, u.avatar, f.id as requestId, f.timestamp
            FROM friends f
            JOIN users u ON (f.userId = u.email OR f.userId = u.id)
            WHERE f.friendId = ? AND f.status = 'pending'
        `, [userId]);
        res.json(requests);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Send friend request
app.post('/api/friends/request', (req, res) => {
    try {
        const { userId, friendId } = req.body;
        const existing = queryOne(
            'SELECT * FROM friends WHERE (userId = ? AND friendId = ?) OR (userId = ? AND friendId = ?)',
            [userId, friendId, friendId, userId]
        );
        if (existing) return res.status(400).json({ error: 'Request already exists' });

        const id = 'fr_' + Date.now();
        runQuery(
            'INSERT INTO friends (id, userId, friendId, status, timestamp) VALUES (?, ?, ?, ?, ?)',
            [id, userId, friendId, 'pending', new Date().toISOString()]
        );
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Accept friend request
app.post('/api/friends/accept', (req, res) => {
    try {
        const { requestId } = req.body;
        runQuery('UPDATE friends SET status = ? WHERE id = ?', ['accepted', requestId]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Reject/remove friend
app.delete('/api/friends/:id', (req, res) => {
    try {
        runQuery('DELETE FROM friends WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Unfriend
app.post('/api/friends/unfriend', (req, res) => {
    try {
        const { userId, friendId } = req.body;
        runQuery(
            'DELETE FROM friends WHERE (userId = ? AND friendId = ?) OR (userId = ? AND friendId = ?)',
            [userId, friendId, friendId, userId]
        );
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Check friendship status
app.get('/api/friends/status/:userId/:friendId', (req, res) => {
    try {
        const { userId, friendId } = req.params;
        const friend = queryOne(
            'SELECT status FROM friends WHERE (userId = ? AND friendId = ?) OR (userId = ? AND friendId = ?)',
            [userId, friendId, friendId, userId]
        );
        res.json({ status: friend ? friend.status : 'none' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get Public Profile
app.get('/api/public-profile/:email', (req, res) => {
    try {
        const email = req.params.email;
        const user = queryOne('SELECT id, name, email, avatar, title, goal, countryCode, memberSince, lastActive FROM users WHERE email = ? OR id = ?', [email, email]);

        if (!user) return res.status(404).json({ error: 'User not found' });

        // Get limited stats
        const postCount = queryOne('SELECT COUNT(*) as count FROM moments WHERE userId = ?', [user.email])?.count || 0;
        const followerCount = queryOne('SELECT COUNT(*) as count FROM followers WHERE userId = ?', [user.email])?.count || 0;
        const followingCount = queryOne('SELECT COUNT(*) as count FROM followers WHERE followerId = ?', [user.email])?.count || 0;

        // Check streak
        const streak = user.streak || 0;

        res.json({
            ...user,
            stats: {
                posts: postCount,
                followers: followerCount,
                following: followingCount,
                streak
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- Chat Routes ---
// Get messages between two users
app.get('/api/messages/:userId/:friendId', (req, res) => {
    try {
        const { userId, friendId } = req.params;
        const messages = queryAll(`
            SELECT * FROM messages 
            WHERE (LOWER(senderId) = LOWER(?) AND LOWER(receiverId) = LOWER(?)) 
               OR (LOWER(senderId) = LOWER(?) AND LOWER(receiverId) = LOWER(?))
            ORDER BY timestamp ASC
        `, [userId, friendId, friendId, userId]);
        // Mark as read
        runQuery('UPDATE messages SET read = 1 WHERE LOWER(senderId) = LOWER(?) AND LOWER(receiverId) = LOWER(?)', [friendId, userId]);
        res.json(messages);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Send message
app.post('/api/messages', (req, res) => {
    try {
        const { senderId, receiverId, text } = req.body;
        const id = 'msg_' + Date.now();
        runQuery(
            'INSERT INTO messages (id, senderId, receiverId, text, timestamp) VALUES (?, ?, ?, ?, ?)',
            [id, senderId, receiverId, text, new Date().toISOString()]
        );
        res.json({ success: true, id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get unread message count
app.get('/api/messages/unread/:userId', (req, res) => {
    try {
        const result = queryOne('SELECT COUNT(*) as count FROM messages WHERE LOWER(receiverId) = LOWER(?) AND read = 0', [req.params.userId]);
        res.json({ count: result?.count || 0 });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get friend's moments only
app.get('/api/moments/friends/:userId', (req, res) => {
    try {
        const userId = req.params.userId;
        // Get friend IDs
        const friends1 = queryAll('SELECT friendId FROM friends WHERE userId = ? AND status = ?', [userId, 'accepted']);
        const friends2 = queryAll('SELECT userId as friendId FROM friends WHERE friendId = ? AND status = ?', [userId, 'accepted']);
        const friendIds = [...friends1, ...friends2].map(f => f.friendId);
        friendIds.push(userId); // Include own posts

        if (friendIds.length === 0) return res.json([]);

        const placeholders = friendIds.map(() => '?').join(',');
        const posts = queryAll(`SELECT * FROM moments WHERE userId IN (${placeholders}) ORDER BY timestamp DESC`, friendIds);

        for (let post of posts) {
            const likes = queryAll('SELECT userId FROM likes WHERE postId = ?', [post.id]);
            post.likes = likes.map(l => l.userId);
            post.likeUsers = likes.map(l => {
                const user = queryOne('SELECT name FROM users WHERE email = ? OR id = ?', [l.userId, l.userId]);
                return { userId: l.userId, name: user ? user.name : l.userId };
            });
            post.comments = queryAll('SELECT * FROM comments WHERE postId = ?', [post.id]);
        }
        res.json(posts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// AI Chat endpoint - uses Google Gemini API (free)
app.post('/api/ai/chat', async (req, res) => {
    try {
        const { messages } = req.body;
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({ error: 'Gemini API key not configured. Get one free at https://makersuite.google.com/app/apikey' });
        }

        // Convert messages to Gemini format
        const systemMsg = messages.find(m => m.role === 'system')?.content || '';
        const userMessages = messages.filter(m => m.role !== 'system');

        // Build conversation history for Gemini
        const contents = userMessages.map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }]
        }));

        // Add system instruction to first user message
        if (systemMsg && contents.length > 0 && contents[0].role === 'user') {
            contents[0].parts[0].text = `${systemMsg}\n\nUser: ${contents[0].parts[0].text}`;
        }

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: contents,
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 800
                }
            })
        });

        if (!response.ok) {
            const error = await response.text();
            console.error('Gemini API error:', error);
            return res.status(500).json({ error: 'AI request failed' });
        }

        const data = await response.json();
        const aiMessage = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        res.json({ message: aiMessage });
    } catch (err) {
        console.error('AI Chat error:', err);
        res.status(500).json({ error: err.message });
    }
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
});

// Start server after DB is initialized
initDB().then(() => {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
});
