// ==================== AI CHATBOT ASSISTANT ====================

const botResponses = {
    greetings: ["Hello! I'm AutoSetup's AI Assistant. How can I help you today?",
                "Hi there! Welcome to AutoSetup. What would you like to know?",
                "Greetings! I'm here to assist you 24/7."],
    
    company_motive: {
        keywords: ['motive', 'mission', 'purpose', 'vision', 'goal', 'why', 'objective', 'company', 'about'],
        response: "🎯 **AutoSetup's Mission**: We empower manufacturing companies through intelligent automation solutions. Our goal is to help businesses increase efficiency by 70%, reduce costs by 40%, and achieve ROI within 18-24 months. We believe automation should be accessible, affordable, and transformative for every manufacturing operation."
    },
    
    why_choose_us: {
        keywords: ['choose', 'why choose', 'advantage', 'benefit', 'why us', 'compete'],
        response: "✨ **Why Choose AutoSetup?**\n\n• **Proven Track Record**: 1000+ successful implementations\n• **Expert Team**: 50+ automation specialists\n• **Affordable Solutions**: Payment plans starting at $15K\n• **Fast Deployment**: Average setup time of 2-3 weeks\n• **24/7 Support**: Round-the-clock technical assistance\n• **Custom Solutions**: Tailored automation for your industry\n• **ROI Guarantee**: Most clients see returns within 18 months"
    },
    
    website_help: {
        keywords: ['help', 'how', 'guide', 'tutorial', 'website', 'feature', 'navigation', 'use'],
        response: "📖 **Website Guide**:\n\n**For Clients:**\n• **Signup** - Register your company and get a free cost estimate\n• **Automation Setup** - Learn about 6 automation components\n• **Cost Estimator** - Get customized quotes for your business\n• **Dashboard** - Access your account after signup\n\n**Key Features:**\n🔍 Search by industry or company size\n📊 View real-time ROI calculations\n💬 Contact our team for consultations\n✉️ Receive personalized recommendations"
    },
    
    contact_us: {
        keywords: ['contact', 'email', 'phone', 'support', 'reach', 'message', 'call', 'office', 'address'],
        response: "📞 **How to Reach Us:**\n\n📧 **Email**: support@autosetup.com\n📱 **Phone**: +1-800-AUTO-SETUP (1-800-286-8273)\n💬 **Live Chat**: Available 24/7 on our website\n🕐 **Hours**: Monday-Friday 9AM-6PM EST, Weekend support available\n\nOr fill out the contact form on our website and we'll respond within 2 hours!"
    },
    
    pricing: {
        keywords: ['price', 'cost', 'pricing', 'estimate', 'calculator', 'fee', 'rate', 'charge'],
        response: "💰 **AutoSetup Pricing**:\n\n**Standard Equipment Packages**:\n• Basic AGV System: $15,000 - $50,000\n• Robotic Arm Integration: $50,000 - $150,000\n• Full Factory Automation: $150,000 - $500,000\n\n**Plus Installation**: +25% of equipment cost\n**Financing Available**: Flexible payment plans\n\n👉 Use our **Cost Estimator** tool to get a personalized quote based on your industry and company size!"
    },
    
    products: {
        keywords: ['product', 'equipment', 'robot', 'agv', 'system', 'solution', 'automation'],
        response: "🤖 **Our Automation Solutions**:\n\n1. **AGV Systems** - Autonomous Guided Vehicles for material transport\n2. **Robotic Arms** - 6-axis arms for assembly and welding\n3. **Vision Systems** - AI-powered quality control cameras\n4. **PLC Control** - Smart monitoring and control systems\n5. **Software Solutions** - Real-time analytics dashboards\n6. **Integration Services** - Connect with existing equipment\n\nVisit our **Automation Setup** page to learn more about each solution!"
    },
    
    implementation: {
        keywords: ['implement', 'install', 'setup', 'deploy', 'process', 'timeline', 'how long', 'steps'],
        response: "🛠️ **Implementation Process**:\n\n**Step 1** - Assessment (Week 1): Analyze your facility\n**Step 2** - Design (Week 1-2): Create custom solution\n**Step 3** - Procurement (Week 2-3): Source equipment\n**Step 4** - Installation (Week 3-4): Setup and integration\n**Step 5** - Testing (Week 4): Quality assurance\n**Step 6** - Training (Week 4-5): Staff training and support\n\n⏱️ **Typical Timeline**: 4-5 weeks from start to full operation"
    },
    
    benefits: {
        keywords: ['benefit', 'advantage', 'improve', 'increase', 'roi', 'save', 'profit', 'efficiency'],
        response: "📈 **Key Benefits of Automation**:\n\n✅ **Efficiency**: Increase productivity by 70%\n✅ **Cost**: Reduce operational costs by 40%\n✅ **Quality**: 99%+ accuracy in production\n✅ **ROI**: Return on investment in 18-24 months\n✅ **Safety**: Eliminate dangerous manual tasks\n✅ **Scalability**: Grow without proportional cost increase\n✅ **Uptime**: 99%+ system reliability\n✅ **Data**: Real-time performance insights"
    },
    
    faq: {
        keywords: ['faq', 'question', 'asked', 'common'],
        response: "❓ **Frequently Asked Questions**:\n\n**Q: Is automation expensive?**\nA: Starting packages begin at $15K, with financing available.\n\n**Q: How long does implementation take?**\nA: Typically 4-5 weeks from start to operation.\n\n**Q: Do you provide training?**\nA: Yes, full staff training is included in all packages.\n\n**Q: What about maintenance?**\nA: We provide 24/7 technical support and maintenance plans.\n\n**Q: Can you integrate with existing equipment?**\nA: Absolutely! We specialize in seamless integration.\n\nHave more questions? Feel free to ask!"
    },
    
    signup: {
        keywords: ['signup', 'register', 'create', 'account', 'join', 'membership'],
        response: "📝 **Getting Started is Easy**:\n\n1. Click the **Sign Up** button\n2. Choose your role (Client or Admin)\n3. Fill in your company details\n4. Use our **Cost Estimator** for pricing\n5. Submit your registration\n6. Our team will contact you within 24 hours!\n\n✨ **Benefits of Signing Up:**\n• Personalized cost estimates\n• Direct access to our team\n• Exclusive consultation sessions\n• Priority support"
    },
    
    default: {
        response: "I'm here to help! I can answer questions about:\n• 🎯 Our company mission and values\n• ✨ Why you should choose AutoSetup\n• 📖 How to use our website\n• 📞 How to contact us\n• 💰 Pricing information\n• 🤖 Our automation solutions\n• 🛠️ Implementation process\n• 📈 Benefits of automation\n• ❓ FAQ and more\n\nWhat would you like to know?"
    }
};

let currentChatIndex = 0;
let isInitialMessage = true;

function openChatBot() {
    const chatModal = document.getElementById('chatbotModal');
    if (chatModal) {
        chatModal.style.display = 'block';
        if (isInitialMessage) {
            setTimeout(() => {
                addBotMessage(getRandomGreeting());
                isInitialMessage = false;
            }, 500);
        }
    }
}

function closeChatBot() {
    const chatModal = document.getElementById('chatbotModal');
    if (chatModal) {
        chatModal.style.display = 'none';
    }
}

function getRandomGreeting() {
    return botResponses.greetings[Math.floor(Math.random() * botResponses.greetings.length)];
}

function sendMessage() {
    const inputField = document.getElementById('chatInput');
    const message = inputField.value.trim();
    
    if (message === '') return;
    
    // Add user message
    addUserMessage(message);
    
    // Clear input
    inputField.value = '';
    inputField.focus();
    
    // Get AI response
    setTimeout(() => {
        const response = getBotResponse(message);
        addBotMessage(response);
    }, 500);
}

function addUserMessage(message) {
    const chatBox = document.getElementById('chatMessages');
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-message user-message';
    userMsg.innerHTML = `<div class="message-content">${escapeHtml(message)}</div>`;
    chatBox.appendChild(userMsg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function addBotMessage(message) {
    const chatBox = document.getElementById('chatMessages');
    const botMsg = document.createElement('div');
    botMsg.className = 'chat-message bot-message';
    botMsg.innerHTML = `<div class="message-content">${convertMarkdownToHtml(message)}</div>`;
    chatBox.appendChild(botMsg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check for company motive
    if (botResponses.company_motive.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return botResponses.company_motive.response;
    }
    
    // Check for why choose us
    if (botResponses.why_choose_us.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return botResponses.why_choose_us.response;
    }
    
    // Check for website help
    if (botResponses.website_help.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return botResponses.website_help.response;
    }
    
    // Check for contact
    if (botResponses.contact_us.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return botResponses.contact_us.response;
    }
    
    // Check for pricing
    if (botResponses.pricing.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return botResponses.pricing.response;
    }
    
    // Check for products
    if (botResponses.products.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return botResponses.products.response;
    }
    
    // Check for implementation
    if (botResponses.implementation.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return botResponses.implementation.response;
    }
    
    // Check for benefits
    if (botResponses.benefits.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return botResponses.benefits.response;
    }
    
    // Check for FAQ
    if (botResponses.faq.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return botResponses.faq.response;
    }
    
    // Check for signup
    if (botResponses.signup.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return botResponses.signup.response;
    }
    
    // Default response
    return botResponses.default.response;
}

function convertMarkdownToHtml(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>');
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Handle Enter key in chat input
document.addEventListener('DOMContentLoaded', function() {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                sendMessage();
            }
        });
    }
    
    // Close chatbot when clicking outside
    const chatModal = document.getElementById('chatbotModal');
    if (chatModal) {
        window.onclick = function(event) {
            if (event.target === chatModal) {
                closeChatBot();
            }
        }
    }
});
