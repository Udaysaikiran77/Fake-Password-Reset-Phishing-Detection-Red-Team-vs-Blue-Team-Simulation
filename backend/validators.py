"""
BLUE TEAM MODULE: Link Validation Engine
Detects fake/phishing links and validates their authenticity
"""

import re
from urllib.parse import urlparse

# Trusted domains (Whitelist)
TRUSTED_DOMAINS = [
    "google.com",
    "gmail.com",
    "microsoft.com",
    "office.com",
    "facebook.com",
    "amazon.com",
    "apple.com",
    "linkedin.com"
]

# Common phishing patterns
PHISHING_PATTERNS = {
    "misspelled_domain": [
        r"g00gle",  # Zero instead of O
        r"goolge",  # Typo
        r"microsft",  # Typo
        r"facbook",  # Typo
    ],
    "suspicious_shortened": [
        r"bit\.ly",
        r"tinyurl",
        r"short\.link",
    ],
    "suspicious_protocols": [
        r"^http://",  # Non-HTTPS
        r"^ftp://",
    ]
}


class LinkValidator:
    """Main validation engine for password reset links"""
    
    def __init__(self):
        self.risk_score = 0
        self.warnings = []
        self.details = {}
    
    def validate_link(self, url):
        """Main validation method - returns safety status"""
        self.risk_score = 0
        self.warnings = []
        self.details = {}
        
        # Check for empty/invalid URL
        if not url or not isinstance(url, str):
            return {
                "status": "unsafe",
                "message": "Invalid URL format",
                "risk_level": "CRITICAL"
            }
        
        # Parse URL
        parsed = self._parse_url(url)
        
        # Run validation checks
        self._check_protocol(url)
        self._check_domain(parsed)
        self._check_phishing_patterns(url)
        self._check_url_length(url)
        self._check_suspicious_characters(url)
        
        # Determine final status
        result = self._determine_status()
        result["url"] = url
        result["parsed_domain"] = parsed.netloc
        result["details"] = self.details
        
        return result
    
    def _parse_url(self, url):
        """Safely parse URL"""
        try:
            parsed = urlparse(url)
            return parsed
        except:
            self.warnings.append("Invalid URL format detected")
            self.risk_score += 30
            return None
    
    def _check_protocol(self, url):
        """Check if using HTTPS (secure) vs HTTP (insecure)"""
        if url.startswith("http://"):
            self.warnings.append("⚠️ Not HTTPS - No SSL encryption detected")
            self.risk_score += 25
            self.details["protocol"] = "HTTP (Insecure)"
        elif url.startswith("https://"):
            self.details["protocol"] = "HTTPS (Secure)"
        else:
            self.warnings.append("Unknown protocol - potential spoofing")
            self.risk_score += 40
    
    def _check_domain(self, parsed_url):
        """Check if domain is in trusted list"""
        if not parsed_url:
            return
        
        domain = parsed_url.netloc.lower()
        
        # Check against trusted domains
        is_trusted = any(domain.endswith(trusted) for trusted in TRUSTED_DOMAINS)
        
        if is_trusted:
            self.details["domain_status"] = "✅ TRUSTED"
        else:
            self.warnings.append(f"Domain '{domain}' not in trusted list")
            self.risk_score += 30
            self.details["domain_status"] = "❌ UNTRUSTED"
    
    def _check_phishing_patterns(self, url):
        """Detect common phishing patterns"""
        url_lower = url.lower()
        
        # Check for misspelled domains
        for pattern in PHISHING_PATTERNS["misspelled_domain"]:
            if re.search(pattern, url_lower):
                self.warnings.append(f"🚩 Possible domain typo detected")
                self.risk_score += 35
                break
        
        # Check for shortened URLs
        for pattern in PHISHING_PATTERNS["suspicious_shortened"]:
            if re.search(pattern, url_lower):
                self.warnings.append("🚩 Shortened URL detected - unable to verify destination")
                self.risk_score += 40
                break
    
    def _check_url_length(self, url):
        """Check for excessively long URLs (common in phishing)"""
        if len(url) > 200:
            self.warnings.append("⚠️ Unusually long URL - potential obfuscation")
            self.risk_score += 20
    
    def _check_suspicious_characters(self, url):
        """Check for suspicious characters/encoding"""
        suspicious_chars = ['@', '%00', '%20', '\\x']
        
        for char in suspicious_chars:
            if char in url:
                self.warnings.append(f"🚩 Suspicious character detected: {char}")
                self.risk_score += 15
    
    def _determine_status(self):
        """Determine final safety status based on risk score"""
        if self.risk_score <= 10:
            return {
                "status": "safe",
                "risk_level": "LOW",
                "message": "✅ This link appears to be safe. Proceed with caution.",
                "warnings": self.warnings
            }
        elif self.risk_score <= 30:
            return {
                "status": "suspicious",
                "risk_level": "MEDIUM",
                "message": "⚠️ This link shows some suspicious characteristics. Verify before clicking.",
                "warnings": self.warnings
            }
        else:
            return {
                "status": "unsafe",
                "risk_level": "HIGH",
                "message": "🚨 DANGER: This link is highly suspicious and likely a phishing attempt!",
                "warnings": self.warnings
            }


# Utility function for quick validation
def quick_validate(url):
    """Quick validation without detailed analysis"""
    validator = LinkValidator()
    return validator.validate_link(url)
