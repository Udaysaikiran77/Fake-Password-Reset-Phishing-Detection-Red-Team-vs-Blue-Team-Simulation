/**
 * MAIN JAVASCRIPT FUNCTIONALITY
 * Handles tab switching, email generation, link validation, and education content
 */

// API Base URL
const API_BASE = 'http://127.0.0.1:5000';
let currentEmailLink = '';

// ===== TAB MANAGEMENT =====
document.querySelectorAll('.tab-button').forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');
        switchTab(tabId);
    });
});

function switchTab(tabId) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Deactivate all buttons
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabId).classList.add('active');

    // Activate corresponding button
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');

    // Load education content on demand
    if (tabId === 'education') {
        loadEducationContent();
    }
}

// ===== EMAIL SIMULATOR (RED TEAM) =====
async function generateEmail(emailType) {
    try {
        const response = await fetch(`${API_BASE}/api/generate-email`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: emailType })
        });

        const data = await response.json();

        if (response.ok) {
            currentEmailLink = data.link;
            displayEmail(data);
        } else {
            alert('Error generating email: ' + data.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to generate email. Make sure Flask server is running on port 5000.');
    }
}

function displayEmail(emailData) {
    const emailDisplay = document.getElementById('email-display');
    
    // Create iframe to display HTML
    emailDisplay.innerHTML = `
        <div style="margin-bottom: 15px; padding: 15px; background-color: #f0f0f0; border-radius: 5px;">
            <p><strong>Email Type:</strong> ${emailData.type}</p>
            <p><strong>Description:</strong> ${emailData.description}</p>
            <p><strong>Reset Link:</strong> <code style="background-color: #fff; padding: 5px 10px; border-radius: 3px;">${emailData.link}</code></p>
        </div>
    `;

    // Display HTML email in iframe
    const iframe = document.createElement('iframe');
    iframe.style.width = '100%';
    iframe.style.border = 'none';
    iframe.style.borderRadius = '5px';
    iframe.style.minHeight = '400px';

    emailDisplay.appendChild(iframe);

    // Write HTML to iframe
    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write(emailData.html);
    iframeDoc.close();
}

// ===== LINK VALIDATOR (BLUE TEAM) =====
async function validateLink() {
    const urlInput = document.getElementById('url-input').value.trim();

    if (!urlInput) {
        alert('Please enter a URL');
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/api/validate-link`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: urlInput })
        });

        const result = await response.json();
        displayValidationResult(result);
    } catch (error) {
        console.error('Error:', error);
        alert('Error validating link. Make sure Flask server is running.');
    }
}

function quickTest(url) {
    document.getElementById('url-input').value = url;
    validateLink();
}

function displayValidationResult(result) {
    const resultContainer = document.getElementById('validation-result');
    const resultContent = document.getElementById('result-content');

    // Determine CSS class based on status
    let statusClass = result.status;
    resultContainer.className = `result-container ${statusClass}`;

    // Build result HTML
    let html = `
        <div class="result-status ${statusClass}">
            ${result.message}
        </div>
        <div class="result-details">
            <p><strong>URL:</strong> <code>${result.url}</code></p>
            <p><strong>Domain:</strong> ${result.parsed_domain}</p>
            <p><strong>Risk Level:</strong> <span style="font-weight: 600; color: ${getRiskColor(result.risk_level)}">${result.risk_level}</span></p>
    `;

    // Show warnings if any
    if (result.warnings && result.warnings.length > 0) {
        html += '<p><strong>Warnings:</strong></p><ul class="warning-list">';
        result.warnings.forEach(warning => {
            html += `<li>${warning}</li>`;
        });
        html += '</ul>';
    }

    // Show details
    if (result.details) {
        html += '<p><strong>Details:</strong></p><ul class="warning-list">';
        for (const [key, value] of Object.entries(result.details)) {
            html += `<li><strong>${key}:</strong> ${value}</li>`;
        }
        html += '</ul>';
    }

    html += '</div>';

    resultContent.innerHTML = html;
    resultContainer.style.display = 'block';

    // If phishing detected, show warning
    if (result.status === 'unsafe') {
        showPhishingWarning(result.url);
    }
}

function getRiskColor(riskLevel) {
    const colors = {
        'LOW': '#4CAF50',
        'MEDIUM': '#ff9800',
        'HIGH': '#f44336',
        'CRITICAL': '#d32f2f'
    };
    return colors[riskLevel] || '#999';
}

// ===== PHISHING WARNING =====
function showPhishingWarning(url) {
    const modal = document.getElementById('phishing-modal');
    modal.style.display = 'block';

    // Close button handler
    document.querySelector('.close').onclick = closePhishingModal;
    window.onclick = function(event) {
        if (event.target === modal) {
            closePhishingModal();
        }
    };
}

function closePhishingModal() {
    document.getElementById('phishing-modal').style.display = 'none';
}

// ===== EMAIL ANALYSIS =====
async function analyzeEmail() {
    if (!currentEmailLink) {
        alert('Please generate an email first');
        return;
    }

    // Switch to link validator tab
    switchTab('link-validator');

    // Fill the URL input and validate
    document.getElementById('url-input').value = currentEmailLink;
    validateLink();
}

// ===== EDUCATION CONTENT =====
async function loadEducationContent() {
    const content = document.getElementById('education-content');

    try {
        const response = await fetch(`${API_BASE}/api/education-tips`);
        const tips = await response.json();

        let html = '';

        // How to verify
        html += `
            <div class="education-card">
                <h3>✓ How to Verify Links</h3>
                <ul>
        `;
        tips.how_to_verify.forEach(tip => {
            html += `<li>${tip}</li>`;
        });
        html += `</ul></div>`;

        // Common signs
        html += `
            <div class="education-card">
                <h3>🚩 Common Phishing Signs</h3>
                <ul>
        `;
        tips.common_signs.forEach(sign => {
            html += `<li>${sign}</li>`;
        });
        html += `</ul></div>`;

        // Safe practices
        html += `
            <div class="education-card">
                <h3>✅ Safe Practices</h3>
                <ul>
        `;
        tips.safe_practices.forEach(practice => {
            html += `<li>${practice}</li>`;
        });
        html += `</ul></div>`;

        content.innerHTML = html;
    } catch (error) {
        console.error('Error loading education content:', error);
        content.innerHTML = '<p class="error">Error loading security tips. Make sure Flask server is running.</p>';
    }
}

// ===== REPORT PHISHING =====
async function reportPhishing(url, reason = 'User reported') {
    try {
        const response = await fetch(`${API_BASE}/api/report-phishing`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url, reason })
        });

        const data = await response.json();
        alert(data.message);
    } catch (error) {
        console.error('Error reporting phishing:', error);
        alert('Error reporting. Please try again.');
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔐 Password Reset Phishing Detection System loaded');
    console.log('Red Team vs Blue Team - Educational Simulation');
    
    // Load education tips on page load (optional - can be lazy loaded)
    // Commented out to improve initial load time
    // loadEducationContent();
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const activeTab = document.querySelector('.tab-content.active');
        
        if (activeTab.id === 'link-validator') {
            validateLink();
        }
    }
});
