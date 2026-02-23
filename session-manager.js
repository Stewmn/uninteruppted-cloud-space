// ==================== SESSION MANAGEMENT UTILITY ====================

function checkClientSession() {
    return localStorage.getItem('clientLoggedIn') === 'true';
}

function getClientInfo() {
    return {
        name: localStorage.getItem('clientName'),
        email: localStorage.getItem('clientEmail'),
        loggedIn: checkClientSession()
    };
}

function checkAdminSession() {
    return localStorage.getItem('adminLoggedIn') === 'true';
}

function getAdminInfo() {
    return {
        email: localStorage.getItem('adminEmail'),
        loggedIn: checkAdminSession()
    };
}

function updateNavbarForSession() {
    const adminInfo = getAdminInfo();
    const clientInfo = getClientInfo();
    
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    // Remove any previous auth-related items we added earlier (preserve other nav items)
    navLinks.querySelectorAll('.auth-item').forEach(el => el.remove());

    if (adminInfo.loggedIn) {
        // remove default Sign Up / Admin link if present
        const existingSignupLink = navLinks.querySelector('a.btn-primary[href="user-type.html"]');
        if (existingSignupLink && existingSignupLink.parentElement) existingSignupLink.parentElement.remove();
        // Admin is logged in - append admin info and logout (preserve existing nav items)
        const liDashboard = document.createElement('li');
        liDashboard.className = 'auth-item';
        liDashboard.innerHTML = '<a href="admin-dashboard.html">Dashboard</a>';

        const liAdmin = document.createElement('li');
        liAdmin.className = 'auth-item';
        liAdmin.innerHTML = `<strong style="color: var(--primary-color); font-size: 0.95rem;">Admin: ${adminInfo.email}</strong>`;

        const liLogout = document.createElement('li');
        liLogout.className = 'auth-item';
        liLogout.innerHTML = '<button class="btn-primary" onclick="handleAdminLogout()" style="cursor: pointer; border: none; padding: 0.5rem 1.2rem; font-size: 0.95rem;">Logout</button>';

        navLinks.appendChild(liDashboard);
        navLinks.appendChild(liAdmin);
        navLinks.appendChild(liLogout);
    } else if (clientInfo.loggedIn) {
        // Client is logged in - append welcome and logout (preserve existing nav items)
        const liHome = document.createElement('li');
        liHome.className = 'auth-item';
        liHome.innerHTML = '<a href="index.html">Home</a>';

        const liWelcome = document.createElement('li');
        liWelcome.className = 'auth-item';
        liWelcome.innerHTML = `<strong style="color: var(--primary-color); font-size: 0.95rem;">Welcome, ${clientInfo.name}</strong>`;

        const liLogout = document.createElement('li');
        liLogout.className = 'auth-item';
        liLogout.innerHTML = '<button class="btn-primary" onclick="handleClientLogout()" style="cursor: pointer; border: none; padding: 0.5rem 1.2rem; font-size: 0.95rem;">Logout</button>';

        navLinks.appendChild(liHome);
        navLinks.appendChild(liWelcome);
        navLinks.appendChild(liLogout);
    } else {
        // Ensure default Sign Up / Admin button exists (don't duplicate)
        const existingSignup = navLinks.querySelector('a.btn-primary[href="user-type.html"]');
        if (!existingSignup) {
            const btn = document.createElement('li');
            btn.className = 'auth-item';
            btn.innerHTML = '<a href="user-type.html" class="btn-primary">Sign Up / Admin</a>';
            navLinks.appendChild(btn);
        }
    }
}

function handleClientLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('clientLoggedIn');
        localStorage.removeItem('clientName');
        localStorage.removeItem('clientEmail');
        window.location.href = 'index.html';
    }
}

function handleAdminLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('adminEmail');
        localStorage.removeItem('loginTime');
        window.location.href = 'user-type.html';
    }
}

function redirectIfAlreadyLoggedIn() {
    const currentPage = window.location.pathname;
    const adminInfo = getAdminInfo();
    const clientInfo = getClientInfo();
    
    // If admin is logged in and trying to access login page, redirect to dashboard
    if (adminInfo.loggedIn && (currentPage.includes('admin-login.html') || currentPage.includes('user-type.html'))) {
        window.location.href = 'admin-dashboard.html';
        return;
    }
    
    // If client is logged in and trying to access signup, redirect to home
    if (clientInfo.loggedIn && currentPage.includes('signup.html')) {
        window.location.href = 'index.html';
        return;
    }
}

function injectChatbotForClient() {
    const clientInfo = getClientInfo();
    
    // Only show chatbot for logged-in clients
    if (!clientInfo.loggedIn) {
        return;
    }
    
    // Check if chatbot is already injected
    if (document.getElementById('chatbotModal')) {
        return;
    }
    
    // Inject chatbot HTML into the page
    const chatbotHTML = `
        <div id="chatbotModal" class="modal">
            <div class="chatbot-window">
                <div class="chat-header">
                    <div>
                        <h3>🤖 AutoSetup AI Assistant</h3>
                        <p class="chat-header-subtitle">Available 24/7</p>
                    </div>
                    <button class="close-chat" onclick="closeChatBot()">✕</button>
                </div>
                
                <div id="chatMessages">
                    <!-- Messages will be populated here -->
                </div>
                
                <div class="chat-input-area">
                    <input 
                        type="text" 
                        id="chatInput" 
                        placeholder="Ask me anything..." 
                        autocomplete="off"
                    >
                    <button class="send-message-btn" onclick="sendMessage()" title="Send message">
                        ➤
                    </button>
                </div>
            </div>
        </div>

        <div class="chatbot-icon" onclick="openChatBot()" title="Open AI Assistant">
            💬
            <span class="chatbot-badge">24</span>
        </div>
    `;
    
    // Append to body
    document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    
    // Load chatbot.js if not loaded
    if (!window.openChatBot) {
        const script = document.createElement('script');
        script.src = 'chatbot.js';
        document.body.appendChild(script);
    }
}

// Run on page load
document.addEventListener('DOMContentLoaded', function() {
    redirectIfAlreadyLoggedIn();
    updateNavbarForSession();
    injectChatbotForClient();
});
