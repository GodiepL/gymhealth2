/**
 * Global Chat Widget for GymHealth
 * Refactored from home.html to be used on all pages.
 */

(function () {
    const chatHTML = `
        <div class="chat-overlay" id="chatOverlay"></div>
        <div class="floating-chat-btn" id="floatingChatBtn">
            <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
            <span id="chatMsgBadge" class="chat-badge">0</span>
        </div>
        <div id="floatingChatWidget" class="floating-chat-widget">
            <div id="chatFriendsView">
                <div class="fchat-header">
                    <div class="fchat-header-info">
                        <div class="fchat-header-text">Messages</div>
                    </div>
                    <button class="fchat-close" id="closeChatBtn1">&times;</button>
                </div>
                <div id="chatFriendsList" class="fchat-body"></div>
            </div>
            <div id="chatConvoView" style="display:none;">
                <div class="fchat-header">
                    <button class="fchat-header-back" id="backToChatListBtn">←</button>
                    <div class="fchat-header-info">
                        <img id="chatConvoAvatar" src="images/default_avatar.png" onerror="this.src='images/default_avatar.png'">
                        <div class="fchat-header-text">
                            <span id="chatConvoName">Friend</span>
                            <span id="chatConvoStatus">Offline</span>
                        </div>
                    </div>
                    <button class="fchat-close" id="closeChatBtn2">&times;</button>
                </div>
                <div id="chatConvoMessages" class="fchat-messages"></div>
                <div class="fchat-input-area">
                    <input type="text" id="chatConvoInput" class="fchat-input" placeholder="Type a message...">
                    <button class="fchat-send" id="sendFloatingMsgBtn">
                        <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
                    </button>
                </div>
            </div>
        </div>
    `;

    const chatStyles = `
        .floating-chat-btn {
            position: fixed;
            bottom: 25px;
            right: 25px;
            width: 60px;
            height: 60px;
            background: #000;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            z-index: 999;
            transition: transform 0.2s;
        }
        .floating-chat-btn:hover { transform: scale(1.1); }
        .floating-chat-btn svg { fill: #fff; width: 28px; height: 28px; }
        .chat-badge {
            position: absolute;
            top: -2px;
            right: -2px;
            background: #ef4444;
            color: #fff;
            font-size: 11px;
            font-weight: 700;
            min-width: 20px;
            height: 20px;
            border-radius: 10px;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 0 5px;
            border: 2px solid #fff;
        }
        .chat-badge.show { display: flex; }
        
        .chat-overlay {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            z-index: 997;
            background: rgba(0,0,0,0.1);
            display: none;
        }
        .chat-overlay.show { display: block; }
        
        .floating-chat-widget {
            position: fixed;
            bottom: 100px;
            right: 25px;
            width: 350px;
            height: 450px;
            background: #fff;
            border-radius: 16px;
            box-shadow: 0 5px 30px rgba(0,0,0,0.2);
            z-index: 998;
            display: none;
            flex-direction: column;
            overflow: hidden;
            border: 1px solid #eee;
        }
        .floating-chat-widget.open { display: flex; }
        
        .fchat-header {
            background: #000;
            color: #fff;
            padding: 15px 20px;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .fchat-header-back { background: none; border: none; color: #fff; font-size: 20px; cursor: pointer; margin-right: 10px; }
        .fchat-header-info { display: flex; align-items: center; gap: 10px; flex: 1; overflow: hidden; }
        .fchat-header-info img { width: 35px; height: 35px; border-radius: 50%; object-fit: cover; }
        .fchat-header-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .fchat-header-text span { display: block; font-size: 11px; opacity: 0.7; font-weight: 400; }
        .fchat-close { background: none; border: none; color: #fff; font-size: 24px; cursor: pointer; padding: 0; line-height: 1; }
        
        .fchat-body { flex: 1; overflow-y: auto; }
        .chat-friend-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 20px;
            cursor: pointer;
            transition: background 0.2s;
            border-bottom: 1px solid #f0f0f0;
        }
        .chat-friend-item:hover { background: #f8f8f8; }
        .chat-friend-item img { width: 45px; height: 45px; border-radius: 50%; object-fit: cover; }
        .chat-friend-name { font-weight: 600; font-size: 14px; }
        .chat-friend-status { font-size: 11px; color: #888; }
        .chat-friend-status.online { color: #22c55e; }
        
        #chatConvoView { display: flex; flex-direction: column; height: 100%; width: 100%; }
        .fchat-messages { flex: 1; padding: 15px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; background: #f9f9f9; }
        .fchat-msg { max-width: 80%; padding: 10px 14px; border-radius: 16px; font-size: 14px; line-height: 1.4; word-wrap: break-word; }
        .fchat-msg.sent { background: #000; color: #fff; align-self: flex-end; border-bottom-right-radius: 4px; }
        .fchat-msg.received { background: #e0e0e0; color: #000; align-self: flex-start; border-bottom-left-radius: 4px; }
        
        .fchat-input-area { padding: 12px; border-top: 1px solid #eee; display: flex; gap: 8px; background: #fff; }
        .fchat-input { flex: 1; padding: 10px 15px; border: 1px solid #ddd; border-radius: 20px; font-size: 14px; outline: none; }
        .fchat-send { width: 40px; height: 40px; background: #000; border: none; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; }
        .fchat-send svg { fill: #fff; width: 18px; height: 18px; }
    `;

    // State
    let db = null;
    let currentChatFriend = null;
    let chatPollInterval = null;
    let unreadPollInterval = null;

    function init() {
        db = window.dbInstance || (typeof dbInstance !== 'undefined' ? dbInstance : (typeof GymDatabase !== 'undefined' ? new GymDatabase() : null));
        if (!db || !db.getCurrentUser()) return;

        // Inject Styles
        const styleEl = document.createElement('style');
        styleEl.textContent = chatStyles;
        document.head.appendChild(styleEl);

        // Inject HTML
        const container = document.createElement('div');
        container.innerHTML = chatHTML;
        document.body.appendChild(container);

        // Bind Events
        document.getElementById('floatingChatBtn').onclick = toggleChatWidget;
        document.getElementById('chatOverlay').onclick = closeChatWidget;
        document.getElementById('closeChatBtn1').onclick = closeChatWidget;
        document.getElementById('closeChatBtn2').onclick = closeChatWidget;
        document.getElementById('backToChatListBtn').onclick = backToChatList;
        document.getElementById('sendFloatingMsgBtn').onclick = sendFloatingMessage;
        document.getElementById('chatConvoInput').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') sendFloatingMessage();
        });

        // Initial Polls
        checkUnreadMessages();
        unreadPollInterval = setInterval(checkUnreadMessages, 5000); // Poll unread count every 5s
    }

    async function toggleChatWidget() {
        const widget = document.getElementById('floatingChatWidget');
        const overlay = document.getElementById('chatOverlay');
        const badge = document.getElementById('chatMsgBadge');
        const isOpen = widget.classList.contains('open');

        if (isOpen) {
            closeChatWidget();
        } else {
            widget.classList.add('open');
            overlay.classList.add('show');
            loadChatFriends();
        }
    }

    function closeChatWidget() {
        document.getElementById('floatingChatWidget').classList.remove('open');
        document.getElementById('chatOverlay').classList.remove('show');
        if (chatPollInterval) clearInterval(chatPollInterval);
        backToChatList();
    }

    function backToChatList() {
        document.getElementById('chatFriendsView').style.display = 'block';
        document.getElementById('chatConvoView').style.display = 'none';
        currentChatFriend = null;
        if (chatPollInterval) clearInterval(chatPollInterval);
    }

    async function checkUnreadMessages() {
        if (!db) {
            // Try to re-init db if missing
            db = window.dbInstance || (typeof dbInstance !== 'undefined' ? dbInstance : (typeof GymDatabase !== 'undefined' ? new GymDatabase() : null));
            if (!db) return;
        }
        try {
            const count = await db.getUnreadCount();
            console.log('Unread message count:', count);
            const badge = document.getElementById('chatMsgBadge');
            if (badge) {
                if (count > 0) {
                    badge.textContent = count > 99 ? '99+' : count;
                    badge.style.display = 'flex';
                    badge.classList.add('show');
                } else {
                    badge.style.display = 'none';
                    badge.classList.remove('show');
                }
            }
        } catch (err) {
            console.error('Failed to check unread messages:', err);
        }
    }

    async function loadChatFriends() {
        const user = db.getCurrentUser();
        try {
            const res = await fetch(`${db.API_URL}/friends/${user.email}`);
            const friends = await res.json();
            const list = document.getElementById('chatFriendsList');
            if (friends.length === 0) {
                list.innerHTML = '<div style="padding:20px;text-align:center;color:#888;">No friends found.</div>';
                return;
            }
            list.innerHTML = friends.map(f => `
                <div class="chat-friend-item" onclick="window.openChat('${f.email}', '${f.name || 'User'}', '${f.avatar || 'images/default_avatar.png'}', ${f.lastActive || 0})">
                    <img src="${f.avatar || 'images/default_avatar.png'}" onerror="this.src='images/default_avatar.png'">
                    <div class="chat-friend-info">
                        <div class="chat-friend-name">${f.name || 'User'}</div>
                        <div class="chat-friend-status ${Date.now() - (f.lastActive || 0) < 300000 ? 'online' : ''}">
                            ${Date.now() - (f.lastActive || 0) < 300000 ? 'Online' : 'Offline'}
                        </div>
                    </div>
                </div>
            `).join('');
        } catch (err) { }
    }

    window.openChat = function (friendId, name, avatar, lastActive) {
        currentChatFriend = { id: friendId, name, avatar };
        document.getElementById('chatFriendsView').style.display = 'none';
        document.getElementById('chatConvoView').style.display = 'flex';
        document.getElementById('chatConvoAvatar').src = avatar;
        document.getElementById('chatConvoName').textContent = name;
        document.getElementById('chatConvoStatus').textContent = Date.now() - (lastActive || 0) < 300000 ? 'Online' : 'Offline';

        loadFloatingMessages();
        if (chatPollInterval) clearInterval(chatPollInterval);
        chatPollInterval = setInterval(loadFloatingMessages, 3000);
        checkUnreadMessages(); // Update badge immediately as opening a chat often marks as read
    };

    async function loadFloatingMessages() {
        if (!currentChatFriend) return;
        const user = db.getCurrentUser();
        try {
            const messages = await db.getMessages(currentChatFriend.id);
            const container = document.getElementById('chatConvoMessages');
            const atBottom = container.scrollHeight - container.scrollTop <= container.clientHeight + 50;

            container.innerHTML = messages.map(m => `
                <div class="fchat-msg ${m.senderId === user.email ? 'sent' : 'received'}">
                    ${escapeHtml(m.text)}
                </div>
            `).join('');

            if (atBottom) container.scrollTop = container.scrollHeight;
        } catch (err) { }
    }

    async function sendFloatingMessage() {
        const input = document.getElementById('chatConvoInput');
        const text = input.value.trim();
        if (!text || !currentChatFriend) return;
        try {
            await db.sendMessage(currentChatFriend.id, text);
            input.value = '';
            loadFloatingMessages();
        } catch (err) {
            alert('Failed to send message');
        }
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
