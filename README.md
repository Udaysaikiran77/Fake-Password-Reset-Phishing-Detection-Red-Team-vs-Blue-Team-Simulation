# 🔐 Fake Password Reset Phishing Detection System

A complete **Red Team vs Blue Team** educational project demonstrating phishing attacks and defense mechanisms.

---

## 📋 Project Overview

This application simulates real-world phishing attacks and teaches users how to:
- Identify fake password reset links
- Validate link authenticity
- Recognize phishing attack patterns
- Implement security awareness practices

**Target Audience:** College students, B.Tech projects, cybersecurity learners, security awareness training.

---

## 🎯 Key Features

### 🔴 Red Team (Attack Simulation)
- **Email Simulator**: Generate legitimate and phishing password reset emails
- **Fake Reset Page**: Educational example of phishing UI
- **Attack Patterns**: Common techniques used in phishing attacks

### 🔵 Blue Team (Defense)
- **Link Validator**: Analyze URLs for phishing indicators
- **Risk Assessment**: Multi-criteria validation engine
- **User Education**: Security tips and awareness training
- **Warning System**: Alert users to suspicious links

### 🎓 Education Module
- How to verify links safely
- Common phishing red flags
- Best security practices
- Interactive demonstrations

---

## 📁 Project Structure

```
d:\fake password mail\
├── backend/
│   ├── app.py                  # Main Flask application
│   ├── validators.py           # Link validation engine (BLUE TEAM)
│   ├── email_simulator.py      # Email generation (RED TEAM)
│   └── requirements.txt        # Python dependencies
└── frontend/
    ├── index.html              # Main interface
    ├── phishing.html           # Fake reset page (RED TEAM)
    ├── styles.css              # Styling
    └── script.js               # Client-side logic
```

---

## 🚀 Quick Start

### Step 1: Install Python Dependencies

Open PowerShell and navigate to the backend folder:

```powershell
cd "d:\fake password mail\backend"
pip install -r requirements.txt
```

### Step 2: Run Flask Server

```powershell
python app.py
```

You should see:
```
* Running on http://127.0.0.1:5000
```

### Step 3: Open in Browser

Open your web browser and go to:
```
file:///d:/fake%20password%20mail/frontend/index.html
```

Or create a simple HTTP server:
```powershell
cd "d:\fake password mail\frontend"
python -m http.server 8000
```

Then visit: `http://localhost:8000`

---

## 🎮 How to Use

### 1. **Email Simulator Tab**
   - Click buttons to generate sample emails
   - See legitimate vs phishing email differences
   - Click "Analyze This Link" to validate the link

### 2. **Link Validator Tab**
   - Paste any password reset link
   - Get detailed validation report
   - See warnings and risk assessment
   - Quick-test provided examples

### 3. **Security Education Tab**
   - Learn how to identify phishing
   - Review safe practices
   - Understand common attack patterns

---

## 🔍 How Validation Works

### Link Analysis Checks:

1. **Protocol Check** (HTTP vs HTTPS)
   - HTTP links lack encryption
   - HTTPS is more secure

2. **Domain Validation**
   - Checks against trusted domain list
   - Detects domain spoofing

3. **Pattern Detection**
   - Identifies misspelled domains (g00gle, goolge)
   - Detects shortened URLs
   - Finds suspicious characters

4. **URL Analysis**
   - Checks URL length
   - Scans for suspicious encoding
   - Analyzes parameter structure

### Risk Score System:

```
Risk Score 0-10    → ✅ SAFE
Risk Score 11-30   → ⚠️ SUSPICIOUS  
Risk Score 31+     → 🚨 UNSAFE
```

---

## 📊 Example Validations

### ✅ Safe Link
```
https://accounts.google.com/reset?token=abc123xyz789
```
- HTTPS protocol ✓
- Trusted domain ✓
- No suspicious patterns ✓
- **Result:** SAFE

### 🚩 Suspicious (Typo)
```
https://accounts.g00gle.com/reset?token=abc123xyz789
```
- HTTPS protocol ✓
- Misspelled domain detected ✗
- Pattern matches phishing signature ✗
- **Result:** UNSAFE

### 🚩 Suspicious (Shortened)
```
http://bit.ly/reset123
```
- HTTP (not HTTPS) ✗
- Shortened URL detected ✗
- Destination unknown ✗
- **Result:** UNSAFE

---

## 🔐 Backend API Endpoints

### Validate Link
```
POST /api/validate-link
Content-Type: application/json

{
    "url": "https://example.com/reset"
}

Response:
{
    "status": "safe|suspicious|unsafe",
    "risk_level": "LOW|MEDIUM|HIGH|CRITICAL",
    "message": "...",
    "warnings": [...],
    "details": {...}
}
```

### Generate Email
```
POST /api/generate-email
Content-Type: application/json

{
    "type": "legitimate|phishing_typo|phishing_shortened|phishing_suspicious"
}

Response:
{
    "type": "...",
    "html": "...",
    "link": "...",
    "description": "..."
}
```

### Education Tips
```
GET /api/education-tips

Response:
{
    "how_to_verify": [...],
    "common_signs": [...],
    "safe_practices": [...]
}
```

---

## 🎓 Learning Outcomes

After completing this project, you'll understand:

1. ✅ How phishing emails are crafted
2. ✅ Common attack patterns and deception techniques
3. ✅ How to validate URLs and identify fake links
4. ✅ Security awareness and user education
5. ✅ Red Team vs Blue Team security concepts
6. ✅ Real-world cybersecurity practices

---

## 🔧 Technology Stack

| Component | Technology |
|-----------|-----------|
| Backend | Python 3.8+ |
| Web Framework | Flask 2.3.0 |
| Frontend | HTML5, CSS3, JavaScript |
| Validation | Python regex, URL parsing |
| CORS | Flask-CORS |

---

## 📝 Customization

### Add More Trusted Domains

Edit [backend/validators.py](backend/validators.py#L11-L20):

```python
TRUSTED_DOMAINS = [
    "company.com",
    "bank.com",
    "your-domain.com",
    # Add more...
]
```

### Add Phishing Patterns

Edit [backend/validators.py](backend/validators.py#L22-L32):

```python
PHISHING_PATTERNS = {
    "custom_pattern": [
        r"pattern1",
        r"pattern2",
    ],
}
```

### Add Sample Emails

Edit [backend/email_simulator.py](backend/email_simulator.py#L72-L91):

```python
SAMPLE_EMAILS = {
    "your_scenario": {
        "recipient": "user@example.com",
        "link": "...",
        "description": "..."
    },
}
```

---

## 🚨 Important Notes

⚠️ **This is Educational Only**
- The phishing page does NOT collect real credentials
- All data is simulated for learning purposes
- For ethical hacking, use in controlled environments only
- Never use for actual phishing or credential theft

---

## 🐛 Troubleshooting

### Issue: "Flask not found"
**Solution:**
```powershell
pip install Flask Flask-CORS
```

### Issue: "Port 5000 already in use"
**Solution:** Change port in [backend/app.py](backend/app.py#L58):
```python
app.run(debug=True, host='127.0.0.1', port=5001)  # Use 5001 instead
```

### Issue: "CORS error in browser console"
**Solution:** Make sure Flask server is running before opening the frontend.

### Issue: "Links not opening in iframe"
**Solution:** Use a local HTTP server instead of `file://` protocol.

---

## 📚 Project Enhancements

Consider adding:
- ✨ Browser extension for automatic link checking
- ✨ Email header analysis module
- ✨ QR code phishing detection
- ✨ Machine learning for pattern recognition
- ✨ Logging and statistics dashboard
- ✨ Multi-language support
- ✨ Mobile app version

---

## 📄 Academic Report Structure

If submitting as a college project:

1. **Introduction** - Project objectives and scope
2. **Literature Review** - Phishing attack trends
3. **System Design** - Architecture and modules
4. **Implementation** - Code and technical details
5. **Results** - Test cases and validations
6. **Conclusion** - Learning outcomes
7. **Appendices** - Code listings

---

## 🔗 Resources

- [OWASP Phishing Prevention](https://owasp.org/)
- [FBI Phishing Guide](https://www.fbi.gov/)
- [NIST Cybersecurity Framework](https://www.nist.gov/)
- [Google Safe Browsing](https://safebrowsing.google.com/)

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the code comments
3. Check console errors (F12 in browser)
4. Verify Flask server is running

---

## 📜 License

This is an educational project for learning purposes.

---

**Made for cybersecurity education and awareness** 🔒
