"""
Background tasks for continuous operations
"""
import asyncio
from core.state import system_state
from core.utils import get_random_malicious_ip, generate_attack_message
import random

# Task control
background_tasks_running = False
tasks = []

async def auto_attack_task():
    """Continuously generate random attacks when auto-mode is enabled"""
    while background_tasks_running:
        if system_state.auto_attack_enabled:
            # Random attack type
            attack_types = ["brute-force", "sql-injection", "port-scan", "ddos", "xss"]
            attack_type = random.choice(attack_types)
            
            # Generate attack
            ip = get_random_malicious_ip()
            message = generate_attack_message(attack_type, ip)
            
            # Add log
            system_state.add_log(attack_type, message, ip, "warning")
            system_state.track_attack(ip)
            
            # Update risk
            system_state.update_risk_level()
            
            # Random delay between 1-5 seconds
            await asyncio.sleep(random.uniform(1, 5))
        else:
            await asyncio.sleep(1)

async def risk_decay_task():
    """Gradually decrease risk score over time"""
    while background_tasks_running:
        await asyncio.sleep(30)  # Every 30 seconds
        
        if system_state.risk_score > 0:
            system_state.risk_score = max(0, system_state.risk_score - 5)
            system_state.update_risk_level()

async def threat_cleanup_task():
    """Clean up old resolved threats"""
    while background_tasks_running:
        await asyncio.sleep(60)  # Every minute
        
        # Remove threats older than 10 minutes (simulated resolution)
        if len(system_state.active_threats) > 20:
            system_state.active_threats = system_state.active_threats[-20:]

async def start_background_tasks():
    """Start all background tasks"""
    global background_tasks_running, tasks
    background_tasks_running = True
    
    tasks = [
        asyncio.create_task(auto_attack_task()),
        asyncio.create_task(risk_decay_task()),
        asyncio.create_task(threat_cleanup_task())
    ]
    
    print("✅ Background tasks started")

async def stop_background_tasks():
    """Stop all background tasks"""
    global background_tasks_running, tasks
    background_tasks_running = False
    
    for task in tasks:
        task.cancel()
    
    await asyncio.gather(*tasks, return_exceptions=True)
    print("✅ Background tasks stopped")
