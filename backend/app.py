"""
MAIN FLASK APPLICATION
Red Team vs Blue Team: Phishing Detection System
"""

from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
from validators import LinkValidator
from email_simulator import generate_sample_email, SAMPLE_EMAILS
import os

app = Flask(__name__, template_folder='../frontend', static_folder='../frontend', static_url_path='')
CORS(app)


@app.route('/')
def index():
    """Main page - shows email and link verification interface"""
    return render_template('index.html')


@app.route('/api/validate-link', methods=['POST'])
def validate_link():
    """BLUE TEAM: Validate a password reset link"""
    data = request.json
    url = data.get('url', '').strip()
    
    if not url:
        return jsonify({
            "status": "error",
            "message": "Please provide a URL to validate"
        }), 400
    
    # Run validation
    validator = LinkValidator()
    result = validator.validate_link(url)
    
    return jsonify(result)


@app.route('/api/generate-email', methods=['POST'])
def generate_email():
    """Generate sample email (legitimate or phishing)"""
    data = request.json
    email_type = data.get('type', 'legitimate')
    
    if email_type not in SAMPLE_EMAILS:
        return jsonify({
            "status": "error",
            "message": "Invalid email type"
        }), 400
    
    email = generate_sample_email(email_type)
    return jsonify(email)


@app.route('/api/phishing-page', methods=['GET'])
def phishing_page():
    """Simulated phishing page (RED TEAM) - shows fake reset form"""
    return render_template('phishing.html')


@app.route('/api/report-phishing', methods=['POST'])
def report_phishing():
    """User reports a phishing link (BLUE TEAM)"""
    data = request.json
    url = data.get('url', '')
    reason = data.get('reason', '')
    
    # In real app, would log to database
    print(f"[PHISHING REPORT] URL: {url}, Reason: {reason}")
    
    return jsonify({
        "status": "success",
        "message": "Thank you for reporting this suspicious link. Our security team will investigate."
    })


@app.route('/api/education-tips', methods=['GET'])
def education_tips():
    """BLUE TEAM: Provide user awareness tips"""
    tips = {
        "how_to_verify": [
            "1. Check the domain carefully - watch for typos (g00gle vs google)",
            "2. Hover over links to see the actual destination URL",
            "3. Check for HTTPS and a padlock icon in the address bar",
            "4. Legitimate companies will never ask for password in email",
            "5. Be suspicious of urgent/threatening language",
            "6. Check email sender address, not just the name"
        ],
        "common_signs": [
            "🚩 Urgent or threatening language",
            "🚩 Generic greeting ('Dear User' instead of your name)",
            "🚩 Poor grammar or spelling",
            "🚩 Asking to verify password via email",
            "🚩 Shortened URLs (bit.ly, tinyurl)",
            "🚩 Misspelled domain names",
            "🚩 Links not matching company domain"
        ],
        "safe_practices": [
            "✅ Go directly to the official website instead of clicking email links",
            "✅ Use bookmarks for important sites",
            "✅ Verify sender email address thoroughly",
            "✅ When in doubt, contact the company directly via phone",
            "✅ Use a password manager to autofill only correct domains",
            "✅ Enable two-factor authentication for extra security"
        ]
    }
    return jsonify(tips)


@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": "Not found"}), 404


@app.errorhandler(500)
def server_error(e):
    return jsonify({"error": "Server error"}), 500


if __name__ == '__main__':
    # Development server
    app.run(debug=True, host='127.0.0.1', port=5000)
