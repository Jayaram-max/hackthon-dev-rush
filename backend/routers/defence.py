"""
Defence System Router
"""
from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

from core.state import system_state

router = APIRouter()

class BlockIPRequest(BaseModel):
    ip_address: str
    reason: str = "Manual block"

class UnblockIPRequest(BaseModel):
    ip_address: str

@router.get("/status")
async def get_defence_status():
    """Get defence system status"""
    return {
        "status": "active",
        "blocked_ips_count": len(system_state.blocked_ips),
        "total_blocked": system_state.total_blocked,
        "active_threats": len(system_state.active_threats),
        "system_status": system_state.system_status.value,
        "auto_defence_enabled": True,
        "firewall_status": "active",
        "intrusion_prevention": "enabled"
    }

@router.get("/blocked-ips")
async def get_blocked_ips():
    """Get all blocked IP addresses"""
    
    # Get attack counts for blocked IPs
    blocked_with_info = []
    for ip in system_state.blocked_ips:
        blocked_with_info.append({
            "ip_address": ip,
            "attack_count": system_state.ip_attack_count.get(ip, 0),
            "last_attack": system_state.ip_last_attack.get(ip).isoformat() if ip in system_state.ip_last_attack else None,
            "status": "blocked"
        })
    
    return {
        "total": len(system_state.blocked_ips),
        "blocked_ips": blocked_with_info
    }

@router.post("/block-ip")
async def block_ip(request: BlockIPRequest):
    """Manually block an IP address"""
    
    if request.ip_address in system_state.blocked_ips:
        return {
            "success": False,
            "message": f"IP {request.ip_address} is already blocked"
        }
    
    system_state.block_ip(request.ip_address)
    
    # Add log
    system_state.add_log(
        "defence",
        f"IP {request.ip_address} manually blocked: {request.reason}",
        request.ip_address,
        "warning"
    )
    
    return {
        "success": True,
        "message": f"IP {request.ip_address} has been blocked",
        "ip_address": request.ip_address,
        "reason": request.reason
    }

@router.post("/unblock-ip")
async def unblock_ip(request: UnblockIPRequest):
    """Unblock an IP address"""
    
    if request.ip_address not in system_state.blocked_ips:
        return {
            "success": False,
            "message": f"IP {request.ip_address} is not blocked"
        }
    
    system_state.blocked_ips.remove(request.ip_address)
    
    # Add log
    system_state.add_log(
        "defence",
        f"IP {request.ip_address} has been unblocked",
        request.ip_address,
        "info"
    )
    
    return {
        "success": True,
        "message": f"IP {request.ip_address} has been unblocked",
        "ip_address": request.ip_address
    }

@router.post("/clear-blocked")
async def clear_all_blocked_ips():
    """Clear all blocked IPs"""
    count = len(system_state.blocked_ips)
    system_state.blocked_ips.clear()
    
    # Add log
    system_state.add_log(
        "defence",
        f"Cleared {count} blocked IPs",
        "system",
        "info"
    )
    
    return {
        "success": True,
        "message": f"Cleared {count} blocked IPs",
        "cleared_count": count
    }

@router.get("/actions")
async def get_defence_actions():
    """Get recent defence actions"""
    
    # Filter defence-related logs
    defence_logs = [
        log.to_dict() for log in system_state.logs 
        if log.attack_type == "defence"
    ]
    
    return {
        "total_actions": len(defence_logs),
        "recent_actions": defence_logs[-20:]  # Last 20 actions
    }

@router.get("/firewall")
async def get_firewall_status():
    """Get firewall status and rules"""
    
    return {
        "status": "active",
        "rules_count": len(system_state.blocked_ips),
        "blocked_ips": list(system_state.blocked_ips),
        "allow_list": [],  # Could be extended
        "default_policy": "deny",
        "last_update": system_state.logs[-1].timestamp if system_state.logs else None
    }

@router.post("/firewall/enable")
async def enable_firewall():
    """Enable firewall (simulated)"""
    system_state.add_log(
        "defence",
        "Firewall enabled",
        "system",
        "info"
    )
    
    return {
        "success": True,
        "message": "Firewall enabled",
        "status": "active"
    }

@router.post("/firewall/disable")
async def disable_firewall():
    """Disable firewall (simulated)"""
    system_state.add_log(
        "defence",
        "Firewall disabled - WARNING",
        "system",
        "warning"
    )
    
    return {
        "success": True,
        "message": "Firewall disabled",
        "status": "inactive"
    }

@router.get("/intrusion-prevention")
async def get_ips_status():
    """Get Intrusion Prevention System status"""
    
    return {
        "status": "enabled",
        "threats_blocked": system_state.total_blocked,
        "active_rules": len(system_state.blocked_ips),
        "detection_mode": "active",
        "last_threat_blocked": system_state.logs[-1].timestamp if system_state.logs else None
    }

@router.post("/auto-defend")
async def toggle_auto_defend(enable: bool = True):
    """Enable or disable automatic defence actions"""
    
    status = "enabled" if enable else "disabled"
    system_state.add_log(
        "defence",
        f"Auto-defence {status}",
        "system",
        "info"
    )
    
    return {
        "success": True,
        "message": f"Auto-defence {status}",
        "auto_defend_enabled": enable
    }

@router.get("/statistics")
async def get_defence_statistics():
    """Get detailed defence statistics"""
    
    # Calculate success rate
    total_threats = len(system_state.active_threats) + system_state.total_blocked
    success_rate = (system_state.total_blocked / total_threats * 100) if total_threats > 0 else 100
    
    return {
        "total_blocked": system_state.total_blocked,
        "currently_blocked": len(system_state.blocked_ips),
        "active_threats": len(system_state.active_threats),
        "success_rate": round(success_rate, 2),
        "defence_actions": len([log for log in system_state.logs if log.attack_type == "defence"]),
        "system_status": system_state.system_status.value
    }

@router.post("/emergency-lockdown")
async def emergency_lockdown():
    """Activate emergency lockdown mode"""
    
    # Block all IPs with attacks
    newly_blocked = []
    for ip in system_state.ip_attack_count.keys():
        if ip not in system_state.blocked_ips:
            system_state.block_ip(ip)
            newly_blocked.append(ip)
    
    # Add log
    system_state.add_log(
        "defence",
        f"EMERGENCY LOCKDOWN ACTIVATED - Blocked {len(newly_blocked)} IPs",
        "system",
        "critical"
    )
    
    # Set system to critical
    system_state.system_status = system_state.SystemStatus.CRITICAL
    
    return {
        "success": True,
        "message": "Emergency lockdown activated",
        "newly_blocked_count": len(newly_blocked),
        "total_blocked": len(system_state.blocked_ips),
        "system_status": "lockdown"
    }

@router.post("/reset-defence")
async def reset_defence_system():
    """Reset defence system (clear blocks, reset counters)"""
    
    blocked_count = len(system_state.blocked_ips)
    
    system_state.blocked_ips.clear()
    system_state.ip_attack_count.clear()
    system_state.ip_last_attack.clear()
    
    # Add log
    system_state.add_log(
        "defence",
        f"Defence system reset - Cleared {blocked_count} blocks",
        "system",
        "info"
    )
    
    return {
        "success": True,
        "message": "Defence system reset",
        "cleared_blocks": blocked_count
    }
