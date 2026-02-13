/**
 * GymHealth Centralized Database
 * Acts as an API client for the MySQL backend.
 */
class GymDatabase {
    constructor() {
        // Dynamic API URL for mobile/desktop support
        this.API_URL = this.determineApiUrl();
        this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
        this.TIMEZONES = {
            'US': 'America/New_York', 'GB': 'Europe/London', 'CA': 'America/Toronto', 'AU': 'Australia/Sydney',
            'IN': 'Asia/Kolkata', 'CN': 'Asia/Shanghai', 'JP': 'Asia/Tokyo', 'DE': 'Europe/Berlin',
            'FR': 'Europe/Paris', 'IT': 'Europe/Rome', 'ES': 'Europe/Madrid', 'BR': 'America/Sao_Paulo',
            'MX': 'America/Mexico_City', 'RU': 'Europe/Moscow', 'KR': 'Asia/Seoul', 'ID': 'Asia/Jakarta',
            'TR': 'Europe/Istanbul', 'SA': 'Asia/Riyadh', 'AE': 'Asia/Dubai', 'SG': 'Asia/Singapore',
            'NL': 'Europe/Amsterdam', 'BE': 'Europe/Brussels', 'CH': 'Europe/Zurich', 'AT': 'Europe/Vienna',
            'SE': 'Europe/Stockholm', 'PL': 'Europe/Warsaw', 'PT': 'Europe/Lisbon', 'GR': 'Europe/Athens',
            'IE': 'Europe/Dublin', 'NZ': 'Pacific/Auckland', 'ZA': 'Africa/Johannesburg',
            'AR': 'America/Argentina/Buenos_Aires', 'CO': 'America/Bogota', 'PH': 'Asia/Manila',
            'VN': 'Asia/Ho_Chi_Minh', 'TH': 'Asia/Bangkok', 'MY': 'Asia/Kuala_Lumpur', 'PK': 'Asia/Karachi',
            'BD': 'Asia/Dhaka', 'NG': 'Africa/Lagos', 'KE': 'Africa/Nairobi', 'GH': 'Africa/Accra',
            'EG': 'Africa/Cairo', 'UA': 'Europe/Kyiv', 'AF': 'Asia/Kabul', 'AL': 'Europe/Tirane',
            'DZ': 'Africa/Algiers',
            'default': 'UTC'
        };
        this.init();
    }

    determineApiUrl() {
        const isAndroid = /Android/i.test(navigator.userAgent);
        const isMobile = (window.Capacitor && window.Capacitor.platform !== 'web') ||
            window.location.protocol.includes('capacitor') ||
            window.location.pathname.includes('android_asset');

        if (isMobile || isAndroid) {
            // Priority 1: Check if we are on an emulator FIRST
            const isEmulator = /sdk|google/i.test(navigator.userAgent) ||
                /google_sdk/i.test(navigator.userAgent);

            if (isEmulator) return 'http://10.0.2.2:3000/api';

            // Priority 2: Check for manual override (only for real devices)
            const manualUrl = localStorage.getItem('manual_api_url');
            if (manualUrl) return manualUrl;

            // Priority 3: Check if we've already found a working IP in this session
            const savedIp = sessionStorage.getItem('known_api_ip');
            if (savedIp) return savedIp;

            // Priority 4: Use tunnel for physical devices
            const tunnelUrl = 'https://cuddly-chicken-85.loca.lt/api';
            return tunnelUrl;
        }

        return (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? '/api' : '/api';
    }

    async init() {
        // Heartbeat logic
        setInterval(async () => {
            try {
                const user = this.getCurrentUser();
                if (user && user.email) {
                    await fetch(`${this.API_URL}/heartbeat`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'bypass-tunnel-reminder': 'true'
                        },
                        body: JSON.stringify({ email: user.email })
                    });
                }
            } catch (err) {
                // console.warn('Heartbeat failed:', err);
            }
        }, 30000); // Every 30s
    }

    // --- Authentication & User Management ---

    async signup(user) {
        user.id = user.id || Date.now().toString();
        const url = `${this.API_URL}/signup`;

        // DEBUG: Show what URL we're using
        alert(`Attempting signup to: ${url}`);

        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'bypass-tunnel-reminder': 'true'
            },
            body: JSON.stringify(user)
        };

        return fetch(url, options)
            .then(async response => {
                const text = await response.text();
                if (!response.ok) throw new Error(`HTTP ${response.status}: ${text.substring(0, 100)}`);
                let data = JSON.parse(text);
                if (data.error) throw new Error(data.error);
                return this.login(user.email, user.password);
            })
            .catch(err => {
                const errorMsg = err.message || 'Unknown error';
                alert(`SIGNUP FAILED\nURL: ${url}\nError: ${errorMsg}`);
                throw err;
            });
    }

    async login(email, password) {
        const url = `${this.API_URL}/login`;
        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'bypass-tunnel-reminder': 'true'
            },
            body: JSON.stringify({ email, password })
        };

        return fetch(url, options)
            .then(async response => {
                const text = await response.text();
                if (!response.ok) throw new Error(`HTTP ${response.status}: ${text.substring(0, 100)}`);
                let data = JSON.parse(text);
                if (data.error) throw new Error(data.error);
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                return data.user;
            })
            .catch(err => {
                const errorMsg = err.message || 'Unknown error';
                alert(`LOGIN FAILED\nURL: ${url}\nError: ${errorMsg}`);
                throw err;
            });
    }

    logout() {
        localStorage.removeItem('currentUser');
    }

    getCurrentUser() {
        return JSON.parse(localStorage.getItem('currentUser'));
    }

    async updateUser(updates) {
        const currentUser = this.getCurrentUser();
        if (!currentUser) throw new Error('No user logged in');

        try {
            const response = await fetch(`${this.API_URL}/update-user`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'bypass-tunnel-reminder': 'true'
                },
                body: JSON.stringify({ email: currentUser.email, updates })
            });

            const data = await response.json();

            if (!response.ok || data.error) {
                throw new Error(data.error || `HTTP ${response.status}`);
            }

            const updatedUser = { ...currentUser, ...updates };
            localStorage.setItem('currentUser', JSON.stringify(updatedUser));

            console.log('User updated successfully in localStorage');
            return updatedUser;
        } catch (error) {
            console.error('updateUser error:', error);
            throw error;
        }
    }

    // --- Workouts ---

    async addWorkout(workout) {
        const user = this.getCurrentUser();
        if (!user) throw new Error('User not logged in');

        workout.userId = user.email;
        workout.date = workout.date || new Date().toISOString().split('T')[0];
        workout.timestamp = new Date().toISOString().slice(0, 19).replace('T', ' ');
        workout.id = Date.now();

        const response = await fetch(`${this.API_URL}/workouts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(workout)
        });
        const data = await response.json();
        if (data.error) throw new Error(data.error);
        return workout;
    }

    async getWorkouts(date = null) {
        const user = this.getCurrentUser();
        if (!user) return [];

        let url = `${this.API_URL}/workouts/${user.email}`;
        if (date) url += `?date=${date}`;

        const response = await fetch(url);
        return await response.json();
    }

    async deleteWorkout(id) {
        await fetch(`${this.API_URL}/workouts/${id}`, { method: 'DELETE' });
    }

    // --- Food ---

    async addFood(food) {
        const user = this.getCurrentUser();
        if (!user) throw new Error('User not logged in');

        food.userId = user.email;
        food.date = food.date || new Date().toISOString().split('T')[0];
        food.timestamp = new Date().toISOString().slice(0, 19).replace('T', ' ');
        food.id = Date.now();

        const response = await fetch(`${this.API_URL}/foods`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(food)
        });
        const data = await response.json();
        if (data.error) throw new Error(data.error);
        return food;
    }

    async getFoods(date = null) {
        const user = this.getCurrentUser();
        if (!user) return [];

        let url = `${this.API_URL}/foods/${user.email}`;
        if (date) url += `?date=${date}`;

        const response = await fetch(url);
        return await response.json();
    }

    async deleteFood(id) {
        await fetch(`${this.API_URL}/foods/${id}`, { method: 'DELETE' });
    }

    // --- Moments ---

    async addPost(media, mediaType, caption) {
        const user = this.getCurrentUser();
        if (!user) throw new Error('User not logged in');

        const post = {
            id: Date.now().toString(),
            userId: user.id || user.email,
            username: user.name || 'Anonymous',
            avatar: user.avatar || 'images/default_avatar.png',
            media: media,
            mediaType: mediaType,
            caption: caption,
            timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ')
        };

        const response = await fetch(`${this.API_URL}/moments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(post)
        });
        return post;
    }

    async getPosts() {
        const response = await fetch(`${this.API_URL}/moments`);
        return await response.json();
    }

    async toggleLike(postId) {
        const user = this.getCurrentUser();
        if (!user) throw new Error('User not logged in');

        const response = await fetch(`${this.API_URL}/moments/${postId}/like`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: user.id || user.email })
        });
        return await response.json();
    }

    // NOTE: Comments and post deletion now use dedicated API endpoints
    // For comments: POST /api/moments/:id/comment - use with {userId, username, avatar, text}
    // For deletion: DELETE /api/moments/:id - clean removal of all related data


    getUserTimeZone() {
        const user = this.getCurrentUser();
        if (!user || !user.countryCode) return Intl.DateTimeFormat().resolvedOptions().timeZone;
        return this.TIMEZONES[user.countryCode] || this.TIMEZONES['default'];
    }

    // --- Public Profiles ---

    async getPublicProfile(email) {
        const response = await fetch(`${this.API_URL}/public-profile/${email}`);
        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || 'Failed to fetch profile');
        }
        return await response.json();
    }

    async checkFriendshipStatus(friendId) {
        const user = this.getCurrentUser();
        if (!user) return 'none';

        const response = await fetch(`${this.API_URL}/friends/status/${user.email}/${friendId}`);
        const data = await response.json();
        return data.status;
    }

    async searchUsers(query) {
        const user = this.getCurrentUser();
        if (!user) return [];
        const response = await fetch(`${this.API_URL}/users/search?q=${encodeURIComponent(query)}&currentUserId=${encodeURIComponent(user.email)}`);
        return await response.json();
    }

    // --- Chat ---

    async getMessages(friendId) {
        const user = this.getCurrentUser();
        if (!user) return [];
        const response = await fetch(`${this.API_URL}/messages/${user.email}/${friendId}`);
        return await response.json();
    }

    async sendMessage(friendId, text) {
        const user = this.getCurrentUser();
        if (!user) throw new Error('User not logged in');

        const response = await fetch(`${this.API_URL}/messages`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                senderId: user.email,
                receiverId: friendId,
                text
            })
        });
        return await response.json();
    }

    async getUnreadCount() {
        const user = this.getCurrentUser();
        if (!user) return 0;
        const response = await fetch(`${this.API_URL}/messages/unread/${user.email}`);
        const data = await response.json();
        return data.count;
    }

    // --- Admin ---

    async getAllUsers() {
        const response = await fetch(`${this.API_URL}/admin/users`);
        return await response.json();
    }

    async deleteUser(email) {
        await fetch(`${this.API_URL}/admin/users/${email}`, { method: 'DELETE' });
    }

    async getUserActivity(email) {
        const response = await fetch(`${this.API_URL}/admin/users/${email}`);
        const data = await response.json();
        // The server returns user + workouts + foods
        // We combine them for activity view
        const activities = [
            ...(data.workouts || []).map(w => ({ ...w, type: 'workout' })),
            ...(data.foods || []).map(f => ({ ...f, type: 'food' }))
        ];
        // Sort by timestamp desc
        return activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }

    async updateUserProfileAsAdmin(email, updates) {
        const response = await fetch(`${this.API_URL}/admin/users/${email}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updates)
        });
        if (!response.ok) throw new Error('Failed to update user');
        return await response.json();
    }
}

const db = new GymDatabase();
console.log('Database initialized');
