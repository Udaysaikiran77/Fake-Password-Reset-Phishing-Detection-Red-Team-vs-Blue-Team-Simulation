"""
EMAIL SIMULATOR MODULE
Generates sample phishing and legitimate password reset emails
"""

from datetime import datetime
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart


class EmailTemplate:
    """Base email template class"""
    
    def __init__(self, recipient_email, reset_link):
        self.recipient_email = recipient_email
        self.reset_link = reset_link
        self.timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    
    def generate_html(self):
        """Override in subclasses"""
        raise NotImplementedError


class LegitimateResetEmail(EmailTemplate):
    """Legitimate password reset email from real service"""
    
    def generate_html(self):
        return f"""
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {{ font-family: Arial, sans-serif; background-color: #f4f4f4; }}
                .container {{ max-width: 600px; margin: 0 auto; background-color: white; padding: 20px; border-radius: 5px; }}
                .header {{ background-color: #2196F3; color: white; padding: 20px; text-align: center; }}
                .content {{ padding: 20px; }}
                .button {{ display: inline-block; background-color: #2196F3; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; }}
                .footer {{ background-color: #f9f9f9; padding: 10px; text-align: center; font-size: 12px; color: #666; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🔒 Password Reset Request</h1>
                </div>
                <div class="content">
                    <p>Hello,</p>
                    <p>You requested to reset your password. Click the button below to proceed:</p>
                    <p><a href="{self.reset_link}" class="button">Reset Password</a></p>
                    <p>Or copy and paste this link in your browser:<br>
                    <code>{self.reset_link}</code></p>
                    <p><strong>⚠️ Security Tip:</strong> Hover over the link to verify the domain before clicking.</p>
                    <p>If you didn't request this, ignore this email.</p>
                </div>
                <div class="footer">
                    <p>Sent at: {self.timestamp}</p>
                    <p>From: security@company.com</p>
                </div>
            </div>
        </body>
        </html>
        """


class PhishingEmail(EmailTemplate):
    """Phishing email with fake/suspicious link"""
    
    def __init__(self, recipient_email, reset_link, sender_spoofed=""):
        super().__init__(recipient_email, reset_link)
        self.sender_spoofed = sender_spoofed or "support@g00gle-security.com"
    
    def generate_html(self):
        return f"""
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {{ font-family: Arial, sans-serif; background-color: #f4f4f4; }}
                .container {{ max-width: 600px; margin: 0 auto; background-color: white; padding: 20px; border-radius: 5px; }}
                .header {{ background-color: #EA4335; color: white; padding: 20px; text-align: center; }}
                .content {{ padding: 20px; }}
                .button {{ display: inline-block; background-color: #EA4335; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; }}
                .footer {{ background-color: #f9f9f9; padding: 10px; text-align: center; font-size: 12px; color: #666; }}
                .urgent {{ color: #d32f2f; font-weight: bold; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>⚡ URGENT: Verify Your Account</h1>
                </div>
                <div class="content">
                    <p class="urgent">Your account has unusual activity detected!</p>
                    <p>Click below to verify your identity immediately:</p>
                    <p><a href="{self.reset_link}" class="button">Verify Account Now</a></p>
                    <p>Direct link:<br>
                    <code>{self.reset_link}</code></p>
                    <p><strong>Act now to secure your account!</strong></p>
                </div>
                <div class="footer">
                    <p>Sent at: {self.timestamp}</p>
                    <p>From: {self.sender_spoofed}</p>
                </div>
            </div>
        </body>
        </html>
        """


# Sample email scenarios
SAMPLE_EMAILS = {
    "legitimate": {
        "recipient": "user@example.com",
        "link": "https://accounts.google.com/reset?token=abc123xyz789",
        "description": "Real Google password reset"
    },
    "phishing_typo": {
        "recipient": "user@example.com",
        "link": "https://accounts.g00gle.com/reset?token=abc123xyz789",
        "description": "Fake - domain typo (g00gle)"
    },
    "phishing_shortened": {
        "recipient": "user@example.com",
        "link": "http://bit.ly/reset123",
        "description": "Fake - shortened URL"
    },
    "phishing_suspicious": {
        "recipient": "user@example.com",
        "link": "https://reset-google.attacker-site.com/accounts?user=admin",
        "description": "Fake - completely different domain"
    }
}


def generate_sample_email(email_type="legitimate"):
    """Generate sample email by type"""
    if email_type not in SAMPLE_EMAILS:
        return None
    
    config = SAMPLE_EMAILS[email_type]
    
    if email_type == "legitimate":
        email = LegitimateResetEmail(config["recipient"], config["link"])
    else:
        email = PhishingEmail(config["recipient"], config["link"])
    
    return {
        "type": email_type,
        "html": email.generate_html(),
        "description": config["description"],
        "link": config["link"],
        "recipient": config["recipient"]
    }
