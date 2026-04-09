"""
Dashboard Router
"""
from fastapi import APIRouter
from datetime import datetime, timedelta
from typing import List, Dict

from core.state import system_state

router = APIRouter()

@router.get("/stats")
async def get_dashboard_stats():
    """Get comprehensive dashboard statistics"""
    
    stats = system_state.get_stats()
    
    # Additional calculations
    recent_attacks = len([
        log for log in system_state.logs[-50:] 
        if log.attack_type != "defence" and log.attack_type != "system"
    ])
    
    # Calculate threat distribution
    threat_distribution = {}
    for threat in system_state.active_threats:
        threat_distribution[threat.threat_type] = threat_distribution.get(threat.threat_type, 0) + 1
    
    return {
        **stats,
        "recent_attacks": recent_attacks,
        "threat_distribution": threat_distribution,
        "uptime": "99.9%",
        "last_update": datetime.now().isoformat()
    }

@router.get("/timeline")
async def get_attack_timeline():
    """Get attack history timeline"""
    
    timeline = []
    
    # Group logs by time intervals (last hour, grouped by 5 minutes)
    now = datetime.now()
    
    for i in range(12):  # Last 12 intervals (1 hour)
        interval_start = now - timedelta(minutes=(i+1)*5)
        interval_end = now - timedelta(minutes=i*5)
        
        # Count attacks in this interval
        interval_logs = [
            log for log in system_state.logs
            if interval_start <= datetime.fromisoformat(log.timestamp) < interval_end
        ]
        
        timeline.append({
            "timestamp": interval_end.isoformat(),
            "attack_count": len(interval_logs),
            "interval": f"{(i+1)*5}-{i*5} min ago"
        })
    
    timeline.reverse()  # Oldest to newest
    
    return {
        "timeline": timeline,
        "total_events": len(system_state.logs)
    }

@router.get("/overview")
async def get_system_overview():
    """Get complete system overview"""
    
    # Get stats
    stats = await get_dashboard_stats()
    
    # Get timeline
    timeline = await get_attack_timeline()
    
    # Get top attackers
    ip_counts = {}
    for log in system_state.logs:
        if log.attack_type not in ["defence", "system"]:
            ip_counts[log.ip_address] = ip_counts.get(log.ip_address, 0) + 1
    
    top_attackers = sorted(ip_counts.items(), key=lambda x: x[1], reverse=True)[:5]
    
    # Get attack type distribution
    attack_types = {}
    for log in system_state.logs:
        if log.attack_type not in ["defence", "system"]:
            attack_types[log.attack_type] = attack_types.get(log.attack_type, 0) + 1
    
    return {
        "stats": stats,
        "timeline": timeline["timeline"],
        "top_attackers": [
            {"ip": ip, "attacks": count} for ip, count in top_attackers
        ],
        "attack_distribution": attack_types,
        "system_health": calculate_system_health()
    }

@router.get("/metrics")
async def get_system_metrics():
    """Get detailed system metrics"""
    
    # Calculate various metrics
    total_logs = len(system_state.logs)
    attack_logs = len([log for log in system_state.logs if log.attack_type not in ["defence", "system"]])
    defence_logs = len([log for log in system_state.logs if log.attack_type == "defence"])
    
    # Calculate detection rate
    detection_rate = (len(system_state.active_threats) / attack_logs * 100) if attack_logs > 0 else 0
    
    # Calculate block rate
    block_rate = (len(system_state.blocked_ips) / len(system_state.ip_attack_count) * 100) if system_state.ip_attack_count else 0
    
    # Calculate response time (simulated)
    avg_response_time = 0.05  # 50ms average
    
    return {
        "total_events": total_logs,
        "attack_events": attack_logs,
        "defence_events": defence_logs,
        "detection_rate": round(detection_rate, 2),
        "block_rate": round(block_rate, 2),
        "avg_response_time_ms": avg_response_time * 1000,
        "system_load": calculate_system_load(),
        "memory_usage": "45%",  # Simulated
        "cpu_usage": "32%",  # Simulated
        "network_traffic": "1.2 GB/s"  # Simulated
    }

@router.get("/alerts")
async def get_active_alerts():
    """Get active security alerts"""
    
    alerts = []
    
    # Critical threats
    critical_threats = [t for t in system_state.active_threats if t.severity == "critical"]
    if critical_threats:
        alerts.append({
            "level": "critical",
            "message": f"{len(critical_threats)} critical threats detected",
            "timestamp": datetime.now().isoformat(),
            "action_required": True
        })
    
    # High risk level
    if system_state.risk_level.value in ["high", "critical"]:
        alerts.append({
            "level": "warning",
            "message": f"System risk level: {system_state.risk_level.value}",
            "timestamp": datetime.now().isoformat(),
            "action_required": True
        })
    
    # Many blocked IPs
    if len(system_state.blocked_ips) > 20:
        alerts.append({
            "level": "info",
            "message": f"{len(system_state.blocked_ips)} IPs currently blocked",
            "timestamp": datetime.now().isoformat(),
            "action_required": False
        })
    
    # Auto-attack mode
    if system_state.auto_attack_enabled:
        alerts.append({
            "level": "info",
            "message": "Auto-attack simulation mode is active",
            "timestamp": datetime.now().isoformat(),
            "action_required": False
        })
    
    return {
        "total_alerts": len(alerts),
        "alerts": alerts
    }

@router.get("/real-time")
async def get_realtime_data():
    """Get real-time dashboard data"""
    
    # Get last 10 logs
    recent_logs = system_state.logs[-10:] if len(system_state.logs) >= 10 else system_state.logs
    
    # Get last 5 threats
    recent_threats = system_state.active_threats[-5:] if len(system_state.active_threats) >= 5 else system_state.active_threats
    
    return {
        "timestamp": datetime.now().isoformat(),
        "stats": system_state.get_stats(),
        "recent_logs": [log.to_dict() for log in reversed(recent_logs)],
        "recent_threats": [threat.to_dict() for threat in reversed(recent_threats)],
        "system_health": calculate_system_health()
    }

@router.get("/reports/summary")
async def get_summary_report():
    """Generate summary report"""
    
    # Attack summary
    attack_types = {}
    for log in system_state.logs:
        if log.attack_type not in ["defence", "system"]:
            attack_types[log.attack_type] = attack_types.get(log.attack_type, 0) + 1
    
    # Severity summary
    severities = {}
    for log in system_state.logs:
        severities[log.severity] = severities.get(log.severity, 0) + 1
    
    # Top IPs
    ip_counts = {}
    for log in system_state.logs:
        if log.attack_type not in ["defence", "system"]:
            ip_counts[log.ip_address] = ip_counts.get(log.ip_address, 0) + 1
    
    top_ips = sorted(ip_counts.items(), key=lambda x: x[1], reverse=True)[:10]
    
    return {
        "report_generated": datetime.now().isoformat(),
        "period": "All time",
        "summary": {
            "total_attacks": system_state.total_attacks,
            "total_threats": system_state.total_threats_detected,
            "total_blocked": system_state.total_blocked,
            "current_risk": system_state.risk_level.value
        },
        "attack_breakdown": attack_types,
        "severity_breakdown": severities,
        "top_attacking_ips": [
            {"ip": ip, "count": count} for ip, count in top_ips
        ],
        "recommendations": generate_recommendations()
    }

@router.get("/charts/attacks-over-time")
async def get_attacks_chart_data():
    """Get data for attacks over time chart"""
    
    # Group by hour for last 24 hours
    now = datetime.now()
    chart_data = []
    
    for i in range(24):
        hour_start = now - timedelta(hours=i+1)
        hour_end = now - timedelta(hours=i)
        
        hour_logs = [
            log for log in system_state.logs
            if hour_start <= datetime.fromisoformat(log.timestamp) < hour_end
            and log.attack_type not in ["defence", "system"]
        ]
        
        chart_data.append({
            "hour": hour_end.strftime("%H:00"),
            "attacks": len(hour_logs)
        })
    
    chart_data.reverse()
    
    return {
        "chart_type": "line",
        "data": chart_data
    }

@router.get("/charts/attack-types")
async def get_attack_types_chart():
    """Get data for attack types pie chart"""
    
    attack_types = {}
    for log in system_state.logs:
        if log.attack_type not in ["defence", "system"]:
            attack_types[log.attack_type] = attack_types.get(log.attack_type, 0) + 1
    
    chart_data = [
        {"type": attack_type, "count": count}
        for attack_type, count in attack_types.items()
    ]
    
    return {
        "chart_type": "pie",
        "data": chart_data
    }

@router.get("/charts/risk-level")
async def get_risk_level_chart():
    """Get risk level history"""
    
    # Simulated risk level history
    return {
        "chart_type": "area",
        "current_risk": system_state.risk_level.value,
        "risk_score": system_state.risk_score,
        "history": [
            {"time": "1h ago", "score": max(0, system_state.risk_score - 30)},
            {"time": "45m ago", "score": max(0, system_state.risk_score - 20)},
            {"time": "30m ago", "score": max(0, system_state.risk_score - 10)},
            {"time": "15m ago", "score": system_state.risk_score - 5},
            {"time": "now", "score": system_state.risk_score}
        ]
    }

def calculate_system_health() -> Dict:
    """Calculate overall system health"""
    
    health_score = 100
    
    # Deduct based on threats
    health_score -= len(system_state.active_threats) * 2
    
    # Deduct based on risk level
    risk_penalties = {"low": 0, "medium": 10, "high": 20, "critical": 40}
    health_score -= risk_penalties.get(system_state.risk_level.value, 0)
    
    # Deduct based on blocked IPs
    health_score -= min(20, len(system_state.blocked_ips))
    
    health_score = max(0, health_score)
    
    if health_score >= 80:
        status = "excellent"
    elif health_score >= 60:
        status = "good"
    elif health_score >= 40:
        status = "fair"
    else:
        status = "poor"
    
    return {
        "score": health_score,
        "status": status,
        "message": get_health_message(status)
    }

def get_health_message(status: str) -> str:
    """Get health status message"""
    messages = {
        "excellent": "System is secure and operating optimally",
        "good": "System is stable with minor threats",
        "fair": "System under moderate threat, monitoring required",
        "poor": "System under significant threat, immediate action required"
    }
    return messages.get(status, "Unknown status")

def calculate_system_load() -> str:
    """Calculate system load percentage"""
    load = min(100, len(system_state.logs) / 10 + len(system_state.active_threats) * 5)
    return f"{int(load)}%"

def generate_recommendations() -> List[str]:
    """Generate security recommendations"""
    recommendations = []
    
    if len(system_state.active_threats) > 10:
        recommendations.append("High threat count detected. Review and resolve active threats.")
    
    if system_state.risk_level.value == "critical":
        recommendations.append("CRITICAL: System at maximum risk. Enable emergency protocols.")
    
    if len(system_state.blocked_ips) > 50:
        recommendations.append("Large number of blocked IPs. Consider reviewing block list.")
    
    if system_state.total_attacks > 200:
        recommendations.append("High attack volume. Implement additional security measures.")
    
    if not recommendations:
        recommendations.append("System security is optimal. Continue monitoring.")
    
    return recommendations
