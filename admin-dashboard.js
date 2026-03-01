// ==================== ADMIN DASHBOARD ====================

// Check if user is authenticated
if (!checkAdminSession()) {
    window.location.href = 'admin-login.html';
}

// ==================== MOCK DATA ====================
let clientsData = JSON.parse(localStorage.getItem('adminClients')) || [];
let communicationsData = JSON.parse(localStorage.getItem('adminCommunications')) || [];

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    const adminEmail = localStorage.getItem('adminEmail');
    document.getElementById('adminEmail').textContent = adminEmail;
    document.getElementById('settingsEmail').textContent = adminEmail;
    
    // Load initial data
    loadDashboardData();
    loadClientsTable();
    populateClientSelect();
    loadCommunicationHistory();
});

// ==================== TAB SWITCHING ====================
function switchTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.admin-tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
        tab.style.display = 'none';
    });
    
    // Hide all menu items active state
    const menuItems = document.querySelectorAll('.sidebar-menu .menu-item');
    menuItems.forEach(item => item.classList.remove('active'));
    
    // Show selected tab
    const selectedTab = document.getElementById(tabName + '-tab');
    if (selectedTab) {
        selectedTab.classList.add('active');
        selectedTab.style.display = 'block';
    }
    
    // Mark menu item as active
    event.target.closest('.menu-item').classList.add('active');
    
    // Load data for specific tabs
    if (tabName === 'clients') {
        loadClientsTable();
    } else if (tabName === 'communications') {
        loadCommunicationHistory();
    } else if (tabName === 'leads') {
        loadLeadsTable();
    }
}

// ==================== DASHBOARD FUNCTIONS ====================
function loadDashboardData() {
    // Load clients from localStorage (in production, from database)
    const allClients = JSON.parse(localStorage.getItem('signupClients')) || [];
    clientsData = allClients;
    
    // Calculate dashboard stats
    const totalClients = clientsData.length;
    const pendingCalls = calculatePendingCalls();
    const completedCalls = calculateCompletedCalls();
    const totalValue = calculateTotalValue();
    
    // Update dashboard
    document.getElementById('totalClients').textContent = totalClients;
    document.getElementById('pendingCalls').textContent = pendingCalls;
    document.getElementById('completedCalls').textContent = completedCalls;
    document.getElementById('totalValue').textContent = formatCurrency(totalValue);
    
    // Load recent activity
    loadRecentActivity();
}

function calculatePendingCalls() {
    return communicationsData.filter(comm => 
        comm.type === 'call' && comm.status === 'scheduled'
    ).length;
}

function calculateCompletedCalls() {
    return communicationsData.filter(comm => 
        comm.type === 'call' && comm.status === 'completed'
    ).length;
}

function calculateTotalValue() {
    return clientsData.reduce((sum, client) => {
        // Parse total cost from client estimate
        const costStr = client.estimatedCost?.replace(/[$,]/g, '') || '0';
        return sum + parseFloat(costStr);
    }, 0);
}

function loadRecentActivity() {
    const recentActivity = document.getElementById('recentActivity');
    const recentClients = clientsData.slice(-5).reverse();
    
    if (recentClients.length === 0) {
        recentActivity.innerHTML = '<p class="empty-message">No recent signups</p>';
        return;
    }
    
    recentActivity.innerHTML = recentClients.map(client => `
        <div class="activity-item">
            <div class="activity-avatar">${client.fullname.charAt(0).toUpperCase()}</div>
            <div class="activity-content">
                <p><strong>${client.fullname}</strong> from ${client.company}</p>
                <small>${client.email}</small>
            </div>
            <div class="activity-time">
                <small>Just now</small>
            </div>
        </div>
    `).join('');
}

// ==================== CLIENTS TABLE ====================
function loadClientsTable() {
    const tableBody = document.getElementById('clientsTableBody');
    
    // Get clients from localStorage
    const allClients = JSON.parse(localStorage.getItem('signupClients')) || [];
    clientsData = allClients;
    
    if (clientsData.length === 0) {
        tableBody.innerHTML = '<tr class="empty-row"><td colspan="7" class="empty-message">No clients registered yet</td></tr>';
        return;
    }
    
    tableBody.innerHTML = clientsData.map((client, index) => `
        <tr>
            <td><strong>${client.fullname}</strong></td>
            <td>${client.email}</td>
            <td>${client.phone}</td>
            <td>${client.company}</td>
            <td>${client.industry || 'N/A'}</td>
            <td>${client.estimatedCost || '-'}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action call" onclick="initiateCall('${client.phone}', '${client.fullname}')">📞 Call</button>
                    <button class="btn-action sms" onclick="initiateSMS('${client.phone}', '${client.fullname}')">💬 SMS</button>
                    <button class="btn-action view" onclick="viewClientDetails(${index})">👁️ View</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function viewClientDetails(index) {
    const client = clientsData[index];
    const modalContent = document.getElementById('clientModalContent');
    
    modalContent.innerHTML = `
        <div class="client-detail-grid">
            <div class="detail-item">
                <label>Full Name</label>
                <p>${client.fullname}</p>
            </div>
            <div class="detail-item">
                <label>Email</label>
                <p>${client.email}</p>
            </div>
            <div class="detail-item">
                <label>Phone</label>
                <p>${client.phone}</p>
            </div>
            <div class="detail-item">
                <label>Company</label>
                <p>${client.company}</p>
            </div>
            <div class="detail-item">
                <label>Industry</label>
                <p>${client.industry || 'N/A'}</p>
            </div>
            <div class="detail-item">
                <label>Estimated Cost</label>
                <p>${client.estimatedCost || 'Not calculated'}</p>
            </div>
            <div class="detail-item full-width">
                <label>Quick Actions</label>
                <div class="quick-actions">
                    <button class="btn-action call" onclick="initiateCall('${client.phone}', '${client.fullname}')">📞 Call Now</button>
                    <button class="btn-action sms" onclick="initiateSMS('${client.phone}', '${client.fullname}')">💬 Send SMS</button>
                    <button class="btn-action email" onclick="initiateEmail('${client.email}', '${client.fullname}')">📧 Send Email</button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('clientModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('clientModal').style.display = 'none';
}

function searchClients() {
    const searchTerm = document.getElementById('clientSearch').value.toLowerCase();
    const tableBody = document.getElementById('clientsTableBody');
    
    const filtered = clientsData.filter(client => 
        client.fullname.toLowerCase().includes(searchTerm) ||
        client.email.toLowerCase().includes(searchTerm) ||
        client.company.toLowerCase().includes(searchTerm)
    );
    
    if (filtered.length === 0) {
        tableBody.innerHTML = '<tr class="empty-row"><td colspan="7" class="empty-message">No matching clients found</td></tr>';
        return;
    }
    
    tableBody.innerHTML = filtered.map((client, index) => `
        <tr>
            <td><strong>${client.fullname}</strong></td>
            <td>${client.email}</td>
            <td>${client.phone}</td>
            <td>${client.company}</td>
            <td>${client.industry || 'N/A'}</td>
            <td>${client.estimatedCost || '-'}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action call" onclick="initiateCall('${client.phone}', '${client.fullname}')">📞</button>
                    <button class="btn-action sms" onclick="initiateSMS('${client.phone}', '${client.fullname}')">💬</button>
                    <button class="btn-action view" onclick="viewClientDetails(${clientsData.indexOf(client)})">👁️</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function applyFilters() {
    const searchTerm = document.getElementById('clientSearch').value.toLowerCase();
    const industryFilter = document.getElementById('filterIndustry').value;
    const costRangeFilter = document.getElementById('filterCostRange').value;
    const tableBody = document.getElementById('clientsTableBody');
    
    let filtered = clientsData.filter(client => {
        // Search filter
        const matchesSearch = client.fullname.toLowerCase().includes(searchTerm) ||
            client.email.toLowerCase().includes(searchTerm) ||
            client.company.toLowerCase().includes(searchTerm);
        
        if (!matchesSearch) return false;
        
        // Industry filter
        if (industryFilter && client.industry !== industryFilter) return false;
        
        // Cost range filter
        if (costRangeFilter) {
            const costStr = client.estimatedCost?.replace(/[$,]/g, '') || '0';
            const cost = parseFloat(costStr);
            
            if (costRangeFilter === '0-50000' && (cost < 0 || cost > 50000)) return false;
            if (costRangeFilter === '50000-150000' && (cost < 50000 || cost > 150000)) return false;
            if (costRangeFilter === '150000-300000' && (cost < 150000 || cost > 300000)) return false;
            if (costRangeFilter === '300000+' && cost < 300000) return false;
        }
        
        return true;
    });
    
    if (filtered.length === 0) {
        tableBody.innerHTML = '<tr class="empty-row"><td colspan="7" class="empty-message">No clients match your filters</td></tr>';
        return;
    }
    
    tableBody.innerHTML = filtered.map((client, index) => `
        <tr>
            <td><strong>${client.fullname}</strong></td>
            <td>${client.email}</td>
            <td>${client.phone}</td>
            <td>${client.company}</td>
            <td>${client.industry || 'N/A'}</td>
            <td>${client.estimatedCost || '-'}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action call" onclick="initiateCall('${client.phone}', '${client.fullname}')">📞</button>
                    <button class="btn-action sms" onclick="initiateSMS('${client.phone}', '${client.fullname}')">💬</button>
                    <button class="btn-action view" onclick="viewClientDetails(${clientsData.indexOf(client)})">👁️</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function resetFilters() {
    document.getElementById('clientSearch').value = '';
    document.getElementById('filterIndustry').value = '';
    document.getElementById('filterCostRange').value = '';
    loadClientsTable();
}

function exportClients() {
    let csv = 'Name,Email,Phone,Company,Industry,Estimated Cost\n';
    
    clientsData.forEach(client => {
        csv += `"${client.fullname}","${client.email}","${client.phone}","${client.company}","${client.industry || 'N/A'}","${client.estimatedCost || 'N/A'}"\n`;
    });
    
    downloadCSV(csv, 'clients.csv');
}

// ==================== COMMUNICATIONS ====================
function populateClientSelect() {
    const select = document.getElementById('commClient');
    
    // Get clients from localStorage
    const allClients = JSON.parse(localStorage.getItem('signupClients')) || [];
    
    select.innerHTML = '<option value="">Choose a client...</option>' + allClients.map((client, index) => 
        `<option value="${index}">${client.fullname} - ${client.company}</option>`
    ).join('');
}

function switchCommType() {
    const commType = document.getElementById('commType').value;
    
    // Hide all sections
    document.getElementById('callSection').style.display = 'none';
    document.getElementById('smsSection').style.display = 'none';
    document.getElementById('emailSection').style.display = 'none';
    
    // Show selected section
    if (commType === 'call') {
        document.getElementById('callSection').style.display = 'block';
    } else if (commType === 'sms') {
        document.getElementById('smsSection').style.display = 'block';
    } else if (commType === 'email') {
        document.getElementById('emailSection').style.display = 'block';
    }
}

function updateSMSCount() {
    const message = document.getElementById('smsMessage').value;
    document.getElementById('charCount').textContent = message.length;
}

function handleSendCommunication(event) {
    event.preventDefault();
    
    const clientIndex = document.getElementById('commClient').value;
    const commType = document.getElementById('commType').value;
    
    if (!clientIndex || !commType) {
        alert('Please select a client and communication type');
        return;
    }
    
    const allClients = JSON.parse(localStorage.getItem('signupClients')) || [];
    const client = allClients[clientIndex];
    
    let commRecord = {
        id: Date.now(),
        clientName: client.fullname,
        clientEmail: client.email,
        clientPhone: client.phone,
        type: commType,
        timestamp: new Date().toLocaleString(),
        status: 'logged'
    };
    
    if (commType === 'call') {
        commRecord.duration = document.getElementById('callNotes').value;
        commRecord.callStatus = document.getElementById('callStatus').value;
    } else if (commType === 'sms') {
        commRecord.message = document.getElementById('smsMessage').value;
    } else if (commType === 'email') {
        commRecord.subject = document.getElementById('emailSubject').value;
        commRecord.body = document.getElementById('emailBody').value;
    }
    
    communicationsData.push(commRecord);
    localStorage.setItem('adminCommunications', JSON.stringify(communicationsData));
    
    // Show success
    alert(`${commType.toUpperCase()} communication logged successfully!`);
    
    // Reset form
    document.getElementById('commForm').reset();
    switchCommType();
    
    // Reload communications history
    loadCommunicationHistory();
}

function loadCommunicationHistory() {
    const historyList = document.getElementById('commHistoryList');
    
    if (communicationsData.length === 0) {
        historyList.innerHTML = '<p class="empty-message">No communications yet</p>';
        return;
    }
    
    historyList.innerHTML = communicationsData.slice().reverse().map(comm => `
        <div class="history-item">
            <div class="history-icon">${getCommIcon(comm.type)}</div>
            <div class="history-details">
                <p><strong>${comm.clientName}</strong> - ${comm.type.toUpperCase()}</p>
                <small>${comm.timestamp}</small>
            </div>
            <div class="history-preview">
                ${comm.callStatus ? `<span class="status-badge ${comm.callStatus}">${comm.callStatus}</span>` : ''}
                ${comm.message ? `<span class="message-preview">"${comm.message.substring(0, 50)}..."</span>` : ''}
            </div>
        </div>
    `).join('');
}

function getCommIcon(type) {
    switch(type) {
        case 'call': return '📞';
        case 'sms': return '💬';
        case 'email': return '📧';
        default: return '💭';
    }
}

function filterCommunications() {
    // Filter logic would be implemented here
    loadCommunicationHistory();
}

// ==================== COMMUNICATION ACTIONS ====================
function initiateCall(phone, name) {
    alert(`Initiating call to ${name} at ${phone}\nIn a real application, this would initiate a VoIP call.`);
    // In production: tel: link or VoIP integration
}

function initiateSMS(phone, name) {
    alert(`Opening SMS interface for ${name} at ${phone}`);
    // In production: sms: link or SMS gateway integration
}

function initiateEmail(email, name) {
    alert(`Opening email interface for ${name} at ${email}`);
    // In production: mailto: link or email client integration
}

// ==================== LEADS MANAGEMENT ====================
function loadLeadsTable() {
    const tableBody = document.getElementById('leadsTableBody');
    
    // Create leads from clients
    const leads = clientsData.map(client => ({
        ...client,
        status: 'warm',
        lastContact: 'Today',
        nextAction: 'Schedule consultation'
    }));
    
    if (leads.length === 0) {
        tableBody.innerHTML = '<tr class="empty-row"><td colspan="7" class="empty-message">No leads available</td></tr>';
        return;
    }
    
    tableBody.innerHTML = leads.map(lead => `
        <tr>
            <td>${lead.fullname}</td>
            <td>${lead.company}</td>
            <td>${lead.estimatedCost || '-'}</td>
            <td><span class="lead-status ${lead.status}">${lead.status}</span></td>
            <td>${lead.lastContact}</td>
            <td>${lead.nextAction}</td>
            <td>
                <button class="btn-action" onclick="updateLeadStatus('${lead.email}')">📝 Update</button>
            </td>
        </tr>
    `).join('');
}

function filterLeads() {
    // Filter implementation
    loadLeadsTable();
}

function updateLeadStatus(email) {
    alert(`Update lead status for ${email}`);
}

// ==================== REPORTS ====================
function exportReportCSV() {
    let csv = 'Admin Report - ' + new Date().toLocaleDateString() + '\n\n';
    csv += 'STATISTICS\n';
    csv += `Total Clients,${clientsData.length}\n`;
    csv += `Total Communications,${communicationsData.length}\n`;
    csv += `Completed Calls,${calculateCompletedCalls()}\n`;
    csv += `Pending Calls,${calculatePendingCalls()}\n`;
    csv += `Total Value,$${calculateTotalValue()}\n`;
    
    downloadCSV(csv, 'admin_report.csv');
}

function exportReportPDF() {
    alert('PDF export functionality would be implemented with a library like jsPDF');
}

function downloadMyData() {
    alert('Your admin data is being prepared for download...');
}

// ==================== UTILITY FUNCTIONS ====================
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

function downloadCSV(csvContent, filename) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

function editClient() {
    alert('Edit functionality would be implemented here');
    closeModal();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('clientModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}
