// ===== PAGE NAVIGATION =====
function goToPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

function goToHome() {
    goToPage('home-page');
    clearAllForms();
}

function goToForgotPassword() {
    goToPage('forgot-page');
}

function goToEmail() {
    goToPage('email-page');
}

function goToAnalysis() {
    goToPage('analysis-page');
}

// ===== PASSWORD RESET WORKFLOW =====
let currentEmail = '';
let currentScenario = '';
let currentEmailContent = '';

function sendResetEmail() {
    const email = document.getElementById('reset-email').value;
    const scenario = document.querySelector('input[name="scenario"]:checked').value;
    
    if (!email) {
        alert('Please enter an email address');
        return;
    }

    currentEmail = email;
    currentScenario = scenario;

    // Call backend to generate email
    fetch('/api/generate-email', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: email,
            scenario: scenario
        })
    })
    .then(response => response.json())
    .then(data => {
        currentEmailContent = data.email_html;
        
        // Update email viewer
        const emailViewer = document.getElementById('email-viewer');
        emailViewer.innerHTML = `
            <div class="email-header">
                <div class="email-from">From: ${data.from_address}</div>
                <div class="email-subject">Subject: ${data.subject}</div>
                <div class="email-time">Date: ${new Date().toLocaleString()}</div>
            </div>
            <div class="email-body">
                ${data.email_html}
            </div>
        `;

        // Navigate to email page
        goToEmail();
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to generate email. Please try again.');
    });
}

// ===== EMAIL ANALYSIS =====
function analyzeEmailLink() {
    // Extract the reset link from the email content
    const linkMatch = currentEmailContent.match(/https?:\/\/[^\s<>"{}|\\^`\[\]']*/);
    const resetLink = linkMatch ? linkMatch[0] : null;

    if (!resetLink) {
        alert('No password reset link found in the email');
        return;
    }

    // Show loading
    document.getElementById('analysis-result').innerHTML = '<div class="loading">Analyzing email link...</div>';
    
    // Call backend to analyze link
    fetch('/api/validate-link', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            url: resetLink,
            email: currentEmail,
            scenario: currentScenario
        })
    })
    .then(response => response.json())
    .then(data => {
        displayAnalysisResults(data);
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('analysis-result').innerHTML = `
            <div class="result-error">
                <h3>Analysis Error</h3>
                <p>Failed to analyze the email link. Please try again.</p>
            </div>
        `;
    });
}

function displayAnalysisResults(data) {
    const resultBox = document.getElementById('analysis-result');
    const riskScore = data.risk_score;
    const status = data.status;
    
    let statusColor = 'safe';
    let statusIcon = '✅';
    let statusTitle = 'Email is Safe';
    
    if (status === 'suspicious') {
        statusColor = 'warning';
        statusIcon = '⚠️';
        statusTitle = 'Suspicious Email';
    } else if (status === 'unsafe') {
        statusColor = 'dangerous';
        statusIcon = '🚨';
        statusTitle = 'Phishing Email Detected!';
    }

    let checksHTML = '';
    const checks = data.detailed_checks || [];
    
    checks.forEach(check => {
        const checkStatus = check.passed ? '✅' : '❌';
        checksHTML += `
            <div class="check-item ${check.passed ? 'passed' : 'failed'}">
                <span class="check-icon">${checkStatus}</span>
                <span class="check-name">${check.check}</span>
                <span class="check-reason">${check.reason}</span>
            </div>
        `;
    });

    resultBox.innerHTML = `
        <div class="result-header ${statusColor}">
            <div class="result-icon">${statusIcon}</div>
            <h2>${statusTitle}</h2>
            <p class="risk-score">Risk Score: <span class="score-value">${riskScore}/100</span></p>
        </div>

        <div class="result-details">
            <h3>🔍 Analysis Details</h3>
            <div class="checks-container">
                ${checksHTML}
            </div>
        </div>

        <div class="result-url-analysis">
            <h3>🔗 URL Analysis</h3>
            <div class="url-box">
                <p class="url-text">${data.url}</p>
                <div class="url-breakdown">
                    <p><strong>Domain:</strong> ${data.domain}</p>
                    <p><strong>Protocol:</strong> ${data.protocol}</p>
                    <p><strong>Length:</strong> ${data.url.length} characters</p>
                </div>
            </div>
        </div>

        <div class="result-recommendation">
            <h3>💡 Recommendation</h3>
            <p>${data.recommendation}</p>
        </div>
    `;

    // If phishing detected, show warning modal
    if (status === 'unsafe') {
        showPhishingModal(data.reason);
    }

    // Navigate to analysis page
    goToAnalysis();
}

function showPhishingModal(reason) {
    document.getElementById('phishing-reason').textContent = reason || 'This email exhibits multiple characteristics of a phishing attempt.';
    document.getElementById('phishing-modal').style.display = 'flex';
}

function closePhishingModal() {
    document.getElementById('phishing-modal').style.display = 'none';
}

// ===== UTILITY FUNCTIONS =====
function clearAllForms() {
    document.querySelectorAll('form').forEach(form => form.reset());
    currentEmail = '';
    currentScenario = '';
    currentEmailContent = '';
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Set default page
    goToPage('home-page');

    // Add smooth transitions
    document.querySelectorAll('.page').forEach(page => {
        page.style.transition = 'opacity 0.3s ease-in-out';
    });
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('phishing-modal');
    const modalContent = document.querySelector('.modal-content');
    
    if (event.target === modal) {
        closePhishingModal();
    }
});
