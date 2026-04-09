"""
Global in-memory state management
"""
from datetime import datetime
from typing import List, Dict, Set
from dataclasses import dataclass, field
from enum import Enum

class RiskLevel(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"

class SystemStatus(str, Enum):
    SECURE = "secure"
    MONITORING = "monitoring"
    UNDER_ATTACK = "under_attack"
    CRITICAL = "critical"

@dataclass
class LogEntry:
    timestamp: str
    attack_type: str
    message: str
    ip_address: str
    severity: str = "info"
    
    def to_dict(self):
        return {
            "timestamp": self.timestamp,
            "attack_type": self.attack_type,
            "message": self.message,
            "ip_address": self.ip_address,
            "severity": self.severity
        }

@dataclass
class ThreatInfo:
    threat_id: str
    threat_type: str
    ip_address: str
    detected_at: str
    severity: str
    status: str = "active"
    
    def to_dict(self):
        return {
            "threat_id": self.threat_id,
            "threat_type": self.threat_type,
            "ip_address": self.ip_address,
            "detected_at": self.detected_at,
            "severity": self.severity,
            "status": self.status
        }

class SystemState:
    """Global system state - in-memory storage"""
    
    def __init__(self):
        # Logs storage
        self.logs: List[LogEntry] = []
        
        # Threats tracking
        self.active_threats: List[ThreatInfo] = []
        
        # Defence system
        self.blocked_ips: Set[str] = set()
        
        # Attack tracking per IP
        self.ip_attack_count: Dict[str, int] = {}
        self.ip_last_attack: Dict[str, datetime] = {}
        
        # Risk management
        self.risk_level: RiskLevel = RiskLevel.LOW
        self.risk_score: int = 0
        
        # System status
        self.system_status: SystemStatus = SystemStatus.SECURE
        
        # Statistics
        self.total_attacks: int = 0
        self.total_blocked: int = 0
        self.total_threats_detected: int = 0
        
        # Auto-attack mode
        self.auto_attack_enabled: bool = False
        
    def add_log(self, attack_type: str, message: str, ip_address: str, severity: str = "info"):
        """Add a log entry"""
        log = LogEntry(
            timestamp=datetime.now().isoformat(),
            attack_type=attack_type,
            message=message,
            ip_address=ip_address,
            severity=severity
        )
        self.logs.append(log)
        
        # Keep only last 1000 logs to prevent memory overflow
        if len(self.logs) > 1000:
            self.logs = self.logs[-1000:]
        
        return log
    
    def add_threat(self, threat_type: str, ip_address: str, severity: str):
        """Add a detected threat"""
        threat_id = f"THR-{len(self.active_threats) + 1:04d}"
        threat = ThreatInfo(
            threat_id=threat_id,
            threat_type=threat_type,
            ip_address=ip_address,
            detected_at=datetime.now().isoformat(),
            severity=severity
        )
        self.active_threats.append(threat)
        self.total_threats_detected += 1
        
        # Keep only last 100 threats
        if len(self.active_threats) > 100:
            self.active_threats = self.active_threats[-100:]
        
        return threat
    
    def block_ip(self, ip_address: str):
        """Block an IP address"""
        if ip_address not in self.blocked_ips:
            self.blocked_ips.add(ip_address)
            self.total_blocked += 1
            self.add_log(
                "defence",
                f"IP {ip_address} has been blocked",
                ip_address,
                "warning"
            )
    
    def track_attack(self, ip_address: str):
        """Track attack attempts per IP"""
        self.total_attacks += 1
        
        if ip_address in self.ip_attack_count:
            self.ip_attack_count[ip_address] += 1
        else:
            self.ip_attack_count[ip_address] = 1
        
        self.ip_last_attack[ip_address] = datetime.now()
    
    def update_risk_level(self):
        """Update system risk level based on current state"""
        # Calculate risk score
        active_threats_score = len(self.active_threats) * 10
        blocked_ips_score = len(self.blocked_ips) * 5
        recent_attacks_score = min(self.total_attacks, 100)
        
        self.risk_score = active_threats_score + blocked_ips_score + recent_attacks_score
        
        # Determine risk level
        if self.risk_score < 30:
            self.risk_level = RiskLevel.LOW
            self.system_status = SystemStatus.SECURE
        elif self.risk_score < 60:
            self.risk_level = RiskLevel.MEDIUM
            self.system_status = SystemStatus.MONITORING
        elif self.risk_score < 100:
            self.risk_level = RiskLevel.HIGH
            self.system_status = SystemStatus.UNDER_ATTACK
        else:
            self.risk_level = RiskLevel.CRITICAL
            self.system_status = SystemStatus.CRITICAL
    
    def get_stats(self):
        """Get system statistics"""
        return {
            "total_attacks": self.total_attacks,
            "active_threats": len(self.active_threats),
            "blocked_ips_count": len(self.blocked_ips),
            "total_blocked": self.total_blocked,
            "total_threats_detected": self.total_threats_detected,
            "risk_level": self.risk_level.value,
            "risk_score": self.risk_score,
            "system_status": self.system_status.value,
            "auto_attack_enabled": self.auto_attack_enabled
        }
    
    def reset(self):
        """Reset system state (for testing)"""
        self.__init__()

# Global system state instance
system_state = SystemState()
