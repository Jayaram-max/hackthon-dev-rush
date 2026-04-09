"""
Attack Simulation Router
"""
from fastapi import APIRouter, BackgroundTasks
from pydantic import BaseModel
from typing import Optional
import random

from core.state import system_state
from core.utils import generate_random_ip, generate_attack_message, get_random_malicious_ip

router = APIRouter()

class AttackResponse(BaseModel):
    success: bool
    message: str
    attack_type: str
    ip_address: str
    timestamp: str

class AutoModeResponse(BaseModel):
    success: bool
    message: str
    auto_mode_enabled: bool

@router.post("/brute-force", response_model=AttackResponse)
async def simulate_brute_force():
    """Simulate a brute force attack"""
    ip = get_random_malicious_ip()
    message = generate_attack_message("brute-force", ip)
    
    # Add log
    log = system_state.add_log("brute-force", message, ip, "warning")
    
    # Track attack
    system_state.track_attack(ip)
    
    # Check if this IP should be detected as threat
    if system_state.ip_attack_count.get(ip, 0) >= 3:
        system_state.add_threat("brute-force", ip, "high")
        system_state.block_ip(ip)
    
    # Update risk
    system_state.update_risk_level()
    
    return AttackResponse(
        success=True,
        message=message,
        attack_type="brute-force",
        ip_address=ip,
        timestamp=log.timestamp
    )

@router.post("/sql-injection", response_model=AttackResponse)
async def simulate_sql_injection():
    """Simulate a SQL injection attack"""
    ip = get_random_malicious_ip()
    message = generate_attack_message("sql-injection", ip)
    
    # Add log
    log = system_state.add_log("sql-injection", message, ip, "critical")
    
    # Track attack
    system_state.track_attack(ip)
    
    # SQL injection is always a threat
    system_state.add_threat("sql-injection", ip, "critical")
    
    # High chance of blocking
    if random.random() > 0.3:
        system_state.block_ip(ip)
    
    # Update risk
    system_state.update_risk_level()
    
    return AttackResponse(
        success=True,
        message=message,
        attack_type="sql-injection",
        ip_address=ip,
        timestamp=log.timestamp
    )

@router.post("/port-scan", response_model=AttackResponse)
async def simulate_port_scan():
    """Simulate a port scanning attack"""
    ip = get_random_malicious_ip()
    message = generate_attack_message("port-scan", ip)
    
    # Add log
    log = system_state.add_log("port-scan", message, ip, "medium")
    
    # Track attack
    system_state.track_attack(ip)
    
    # Port scan detection
    if system_state.ip_attack_count.get(ip, 0) >= 2:
        system_state.add_threat("port-scan", ip, "medium")
    
    # Update risk
    system_state.update_risk_level()
    
    return AttackResponse(
        success=True,
        message=message,
        attack_type="port-scan",
        ip_address=ip,
        timestamp=log.timestamp
    )

@router.post("/ddos", response_model=AttackResponse)
async def simulate_ddos():
    """Simulate a DDoS attack"""
    ip = get_random_malicious_ip()
    message = generate_attack_message("ddos", ip)
    
    # Add log
    log = system_state.add_log("ddos", message, ip, "critical")
    
    # Track attack
    system_state.track_attack(ip)
    
    # DDoS is always critical
    system_state.add_threat("ddos", ip, "critical")
    system_state.block_ip(ip)
    
    # Update risk significantly
    system_state.risk_score += 20
    system_state.update_risk_level()
    
    return AttackResponse(
        success=True,
        message=message,
        attack_type="ddos",
        ip_address=ip,
        timestamp=log.timestamp
    )

@router.post("/xss", response_model=AttackResponse)
async def simulate_xss():
    """Simulate a Cross-Site Scripting attack"""
    ip = get_random_malicious_ip()
    message = generate_attack_message("xss", ip)
    
    # Add log
    log = system_state.add_log("xss", message, ip, "high")
    
    # Track attack
    system_state.track_attack(ip)
    
    # XSS detection
    system_state.add_threat("xss", ip, "high")
    
    # Update risk
    system_state.update_risk_level()
    
    return AttackResponse(
        success=True,
        message=message,
        attack_type="xss",
        ip_address=ip,
        timestamp=log.timestamp
    )

@router.post("/auto-mode", response_model=AutoModeResponse)
async def toggle_auto_mode(enable: bool = True):
    """Enable or disable automatic attack generation"""
    system_state.auto_attack_enabled = enable
    
    status = "enabled" if enable else "disabled"
    system_state.add_log(
        "system",
        f"Auto-attack mode {status}",
        "system",
        "info"
    )
    
    return AutoModeResponse(
        success=True,
        message=f"Auto-attack mode {status}",
        auto_mode_enabled=system_state.auto_attack_enabled
    )

@router.get("/auto-mode/status")
async def get_auto_mode_status():
    """Get current auto-mode status"""
    return {
        "auto_mode_enabled": system_state.auto_attack_enabled,
        "total_attacks": system_state.total_attacks
    }

@router.post("/random")
async def simulate_random_attack():
    """Simulate a random attack type"""
    attack_types = ["brute-force", "sql-injection", "port-scan", "ddos", "xss"]
    attack_type = random.choice(attack_types)
    
    # Call the appropriate endpoint
    if attack_type == "brute-force":
        return await simulate_brute_force()
    elif attack_type == "sql-injection":
        return await simulate_sql_injection()
    elif attack_type == "port-scan":
        return await simulate_port_scan()
    elif attack_type == "ddos":
        return await simulate_ddos()
    else:
        return await simulate_xss()
