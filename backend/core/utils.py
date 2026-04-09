"""
Utility functions
"""
import random
from datetime import datetime

def generate_random_ip() -> str:
    """Generate a random IP address"""
    return f"{random.randint(1, 255)}.{random.randint(0, 255)}.{random.randint(0, 255)}.{random.randint(1, 255)}"

def generate_timestamp() -> str:
    """Generate ISO format timestamp"""
    return datetime.now().isoformat()

def generate_malicious_ips() -> list:
    """Generate a pool of known malicious IPs for simulation"""
    return [
        "192.168.1.100",
        "10.0.0.50",
        "172.16.0.200",
        "203.0.113.45",
        "198.51.100.78"
    ]

def get_random_malicious_ip() -> str:
    """Get a random IP from malicious pool or generate new one"""
    if random.random() < 0.3:  # 30% chance to use known malicious IP
        return random.choice(generate_malicious_ips())
    return generate_random_ip()

def calculate_severity(attack_count: int) -> str:
    """Calculate severity based on attack count"""
    if attack_count >= 10:
        return "critical"
    elif attack_count >= 5:
        return "high"
    elif attack_count >= 3:
        return "medium"
    else:
        return "low"

def generate_attack_message(attack_type: str, ip: str) -> str:
    """Generate descriptive attack message"""
    messages = {
        "brute-force": [
            f"Multiple failed login attempts detected from {ip}",
            f"Brute force attack in progress from {ip}",
            f"Suspicious authentication attempts from {ip}"
        ],
        "sql-injection": [
            f"SQL injection attempt detected from {ip}",
            f"Malicious SQL query blocked from {ip}",
            f"Database attack prevented from {ip}"
        ],
        "port-scan": [
            f"Port scanning activity detected from {ip}",
            f"Network reconnaissance attempt from {ip}",
            f"Suspicious port probing from {ip}"
        ],
        "ddos": [
            f"DDoS attack detected from {ip}",
            f"High volume traffic from {ip}",
            f"Potential DDoS threat from {ip}"
        ],
        "xss": [
            f"Cross-site scripting attempt from {ip}",
            f"XSS payload detected from {ip}",
            f"Malicious script injection from {ip}"
        ]
    }
    
    return random.choice(messages.get(attack_type, [f"Attack detected from {ip}"]))
