"""
Threat Detection Router
"""
from fastapi import APIRouter
from typing import List, Dict
from datetime import datetime, timedelta

from core.state import system_state
from core.utils import calculate_severity

router = APIRouter()

@router.get("/")
async def detect_threats():
    """Run threat detection and return active threats"""
    
    # Rule-based detection
    detected_threats = []
    
    # Check for brute force (same IP > 3 attempts)
    for ip, count in system_state.ip_attack_count.items():
        if count >= 3 and ip not in system_state.blocked_ips:
            severity = calculate_severity(count)
            threat = system_state.add_threat("brute-force-detected", ip, severity)
            detected_threats.append(threat.to_dict())
            
            # Auto-block if critical
            if count >= 5:
                system_state.block_ip(ip)
    
    # Check for SQL injection patterns in recent logs
    sql_keywords = ["SELECT", "DROP", "INSERT", "UPDATE", "DELETE", "UNION"]
    for log in system_state.logs[-50:]:  # Check last 50 logs
        if any(keyword in log.message.upper() for keyword in sql_keywords):
            if log.ip_address not in system_state.blocked_ips:
                threat = system_state.add_threat("sql-injection-detected", log.ip_address, "critical")
                detected_threats.append(threat.to_dict())
                system_state.block_ip(log.ip_address)
    
    # Check for anomalies (too many requests in short time)
    now = datetime.now()
    recent_attacks = {}
    
    for ip, last_attack in system_state.ip_last_attack.items():
        if now - last_attack < timedelta(seconds=30):
            recent_attacks[ip] = recent_attacks.get(ip, 0) + 1
    
    for ip, count in recent_attacks.items():
        if count >= 5 and ip not in system_state.blocked_ips:
            threat = system_state.add_threat("anomaly-detected", ip, "high")
            detected_threats.append(threat.to_dict())
            system_state.block_ip(ip)
    
    return {
        "detection_timestamp": datetime.now().isoformat(),
        "total_active_threats": len(system_state.active_threats),
        "newly_detected": len(detected_threats),
        "active_threats": [threat.to_dict() for threat in system_state.active_threats],
        "newly_detected_threats": detected_threats
    }

@router.get("/threats")
async def get_active_threats():
    """Get all active threats"""
    return {
        "total": len(system_state.active_threats),
        "threats": [threat.to_dict() for threat in system_state.active_threats]
    }

@router.get("/threats/{threat_id}")
async def get_threat_details(threat_id: str):
    """Get details of a specific threat"""
    threat = next((t for t in system_state.active_threats if t.threat_id == threat_id), None)
    
    if not threat:
        return {
            "success": False,
            "message": "Threat not found"
        }
    
    # Get related logs
    related_logs = [
        log.to_dict() for log in system_state.logs 
        if log.ip_address == threat.ip_address
    ]
    
    return {
        "success": True,
        "threat": threat.to_dict(),
        "related_logs": related_logs[-10:]  # Last 10 related logs
    }

@router.post("/threats/{threat_id}/resolve")
async def resolve_threat(threat_id: str):
    """Mark a threat as resolved"""
    threat = next((t for t in system_state.active_threats if t.threat_id == threat_id), None)
    
    if not threat:
        return {
            "success": False,
            "message": "Threat not found"
        }
    
    threat.status = "resolved"
    
    # Add log
    system_state.add_log(
        "defence",
        f"Threat {threat_id} resolved",
        threat.ip_address,
        "info"
    )
    
    # Remove from active threats
    system_state.active_threats = [
        t for t in system_state.active_threats if t.threat_id != threat_id
    ]
    
    return {
        "success": True,
        "message": f"Threat {threat_id} resolved",
        "threat": threat.to_dict()
    }

@router.get("/analysis")
async def get_threat_analysis():
    """Get detailed threat analysis"""
    
    # Analyze by threat type
    threat_types = {}
    for threat in system_state.active_threats:
        threat_types[threat.threat_type] = threat_types.get(threat.threat_type, 0) + 1
    
    # Analyze by severity
    severities = {}
    for threat in system_state.active_threats:
        severities[threat.severity] = severities.get(threat.severity, 0) + 1
    
    # Top attacking IPs
    ip_counts = {}
    for threat in system_state.active_threats:
        ip_counts[threat.ip_address] = ip_counts.get(threat.ip_address, 0) + 1
    
    top_ips = sorted(ip_counts.items(), key=lambda x: x[1], reverse=True)[:10]
    
    return {
        "total_threats": len(system_state.active_threats),
        "by_type": threat_types,
        "by_severity": severities,
        "top_attacking_ips": [
            {"ip": ip, "threat_count": count} for ip, count in top_ips
        ],
        "detection_rate": f"{min(100, len(system_state.active_threats) * 10)}%"
    }

@router.get("/patterns")
async def detect_attack_patterns():
    """Detect attack patterns and trends"""
    
    patterns = []
    
    # Pattern 1: Repeated attacks from same IP
    for ip, count in system_state.ip_attack_count.items():
        if count >= 3:
            patterns.append({
                "pattern": "repeated_attacks",
                "ip_address": ip,
                "attack_count": count,
                "severity": calculate_severity(count),
                "description": f"IP {ip} has attempted {count} attacks"
            })
    
    # Pattern 2: Multiple attack types from same IP
    ip_attack_types = {}
    for log in system_state.logs[-100:]:
        if log.ip_address not in ip_attack_types:
            ip_attack_types[log.ip_address] = set()
        ip_attack_types[log.ip_address].add(log.attack_type)
    
    for ip, types in ip_attack_types.items():
        if len(types) >= 3:
            patterns.append({
                "pattern": "multi_vector_attack",
                "ip_address": ip,
                "attack_types": list(types),
                "severity": "high",
                "description": f"IP {ip} using multiple attack vectors"
            })
    
    # Pattern 3: Coordinated attacks (multiple IPs in short time)
    recent_ips = set()
    for log in system_state.logs[-20:]:
        recent_ips.add(log.ip_address)
    
    if len(recent_ips) >= 5:
        patterns.append({
            "pattern": "coordinated_attack",
            "ip_count": len(recent_ips),
            "severity": "critical",
            "description": f"Coordinated attack from {len(recent_ips)} different IPs"
        })
    
    return {
        "patterns_detected": len(patterns),
        "patterns": patterns
    }

@router.post("/scan")
async def run_security_scan():
    """Run a comprehensive security scan"""
    
    # Run detection
    detection_result = await detect_threats()
    
    # Run pattern analysis
    patterns = await detect_attack_patterns()
    
    # Get analysis
    analysis = await get_threat_analysis()
    
    # Update risk level
    system_state.update_risk_level()
    
    return {
        "scan_timestamp": datetime.now().isoformat(),
        "scan_status": "completed",
        "threats_detected": detection_result["total_active_threats"],
        "patterns_found": patterns["patterns_detected"],
        "risk_level": system_state.risk_level.value,
        "recommendations": generate_recommendations()
    }

def generate_recommendations() -> List[str]:
    """Generate security recommendations based on current state"""
    recommendations = []
    
    if len(system_state.active_threats) > 10:
        recommendations.append("High number of active threats detected. Consider enabling stricter firewall rules.")
    
    if len(system_state.blocked_ips) > 20:
        recommendations.append("Many IPs blocked. Review and update IP blacklist.")
    
    if system_state.risk_level.value in ["high", "critical"]:
        recommendations.append("System under significant threat. Enable maximum security protocols.")
    
    if system_state.total_attacks > 100:
        recommendations.append("High attack volume detected. Consider implementing rate limiting.")
    
    if not recommendations:
        recommendations.append("System security is optimal. Continue monitoring.")
    
    return recommendations
