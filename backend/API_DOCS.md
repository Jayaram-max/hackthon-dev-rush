# 📚 Complete API Documentation

Base URL: `http://localhost:8000/api`

## 🎯 Attack Simulation Endpoints

### POST /attack/brute-force
Simulate a brute force attack.

**Response:**
```json
{
  "success": true,
  "message": "Multiple failed login attempts detected from 192.168.1.100",
  "attack_type": "brute-force",
  "ip_address": "192.168.1.100",
  "timestamp": "2024-01-15T10:30:45.123456"
}
```

### POST /attack/sql-injection
Simulate a SQL injection attack.

**Response:** Same structure as brute-force

### POST /attack/port-scan
Simulate a port scanning attack.

**Response:** Same structure as brute-force

### POST /attack/ddos
Simulate a DDoS attack.

**Response:** Same structure as brute-force

### POST /attack/xss
Simulate a Cross-Site Scripting attack.

**Response:** Same structure as brute-force

### POST /attack/random
Simulate a random attack type.

**Response:** Same structure as brute-force

### POST /attack/auto-mode
Enable or disable automatic attack generation.

**Query Parameters:**
- `enable` (boolean): true to enable, false to disable

**Response:**
```json
{
  "success": true,
  "message": "Auto-attack mode enabled",
  "auto_mode_enabled": true
}
```

### GET /attack/auto-mode/status
Get current auto-mode status.

**Response:**
```json
{
  "auto_mode_enabled": true,
  "total_attacks": 45
}
```

---

## 📝 Logs Endpoints

### GET /logs
Get all logs.

**Response:**
```json
{
  "total": 150,
  "logs": [
    {
      "timestamp": "2024-01-15T10:30:45.123456",
      "attack_type": "brute-force",
      "message": "Multiple failed login attempts detected",
      "ip_address": "192.168.1.100",
      "severity": "warning"
    }
  ]
}
```

### GET /logs/recent
Get recent logs.

**Query Parameters:**
- `limit` (int, default: 10): Number of logs to return

**Response:**
```json
{
  "total": 10,
  "logs": [...]
}
```

### GET /logs/filter
Filter logs by criteria.

**Query Parameters:**
- `attack_type` (string, optional): Filter by attack type
- `severity` (string, optional): Filter by severity
- `ip_address` (string, optional): Filter by IP address
- `limit` (int, default: 50): Maximum logs to return

**Response:**
```json
{
  "total": 25,
  "filters": {
    "attack_type": "brute-force",
    "severity": "high",
    "ip_address": null
  },
  "logs": [...]
}
```

### GET /logs/by-type/{attack_type}
Get logs by attack type.

**Path Parameters:**
- `attack_type` (string): Type of attack

**Query Parameters:**
- `limit` (int, default: 20)

**Response:**
```json
{
  "attack_type": "brute-force",
  "total": 15,
  "logs": [...]
}
```

### GET /logs/by-severity/{severity}
Get logs by severity level.

**Path Parameters:**
- `severity` (string): Severity level (info, warning, high, critical)

**Response:**
```json
{
  "severity": "critical",
  "total": 8,
  "logs": [...]
}
```

### GET /logs/stats
Get log statistics.

**Response:**
```json
{
  "total_logs": 150,
  "by_attack_type": {
    "brute-force": 45,
    "sql-injection": 30,
    "port-scan": 25
  },
  "by_severity": {
    "info": 50,
    "warning": 60,
    "high": 30,
    "critical": 10
  }
}
```

### DELETE /logs/clear
Clear all logs.

**Response:**
```json
{
  "success": true,
  "message": "Cleared 150 logs",
  "cleared_count": 150
}
```

### WS /logs/ws
WebSocket endpoint for real-time log streaming.

**Messages Received:**
```json
// Initial logs
{
  "type": "initial",
  "logs": [...]
}

// New log
{
  "type": "new_log",
  "log": {...}
}

// Periodic stats
{
  "type": "stats",
  "stats": {...}
}
```

---

## 🔍 Threat Detection Endpoints

### GET /detect
Run threat detection and return active threats.

**Response:**
```json
{
  "detection_timestamp": "2024-01-15T10:30:45.123456",
  "total_active_threats": 12,
  "newly_detected": 3,
  "active_threats": [
    {
      "threat_id": "THR-0001",
      "threat_type": "brute-force-detected",
      "ip_address": "192.168.1.100",
      "detected_at": "2024-01-15T10:30:45.123456",
      "severity": "high",
      "status": "active"
    }
  ],
  "newly_detected_threats": [...]
}
```

### GET /detect/threats
Get all active threats.

**Response:**
```json
{
  "total": 12,
  "threats": [...]
}
```

### GET /detect/threats/{threat_id}
Get details of a specific threat.

**Path Parameters:**
- `threat_id` (string): Threat ID

**Response:**
```json
{
  "success": true,
  "threat": {...},
  "related_logs": [...]
}
```

### POST /detect/threats/{threat_id}/resolve
Mark a threat as resolved.

**Path Parameters:**
- `threat_id` (string): Threat ID

**Response:**
```json
{
  "success": true,
  "message": "Threat THR-0001 resolved",
  "threat": {...}
}
```

### GET /detect/analysis
Get detailed threat analysis.

**Response:**
```json
{
  "total_threats": 12,
  "by_type": {
    "brute-force-detected": 5,
    "sql-injection-detected": 4,
    "anomaly-detected": 3
  },
  "by_severity": {
    "low": 2,
    "medium": 4,
    "high": 4,
    "critical": 2
  },
  "top_attacking_ips": [
    {"ip": "192.168.1.100", "threat_count": 5}
  ],
  "detection_rate": "95%"
}
```

### GET /detect/patterns
Detect attack patterns and trends.

**Response:**
```json
{
  "patterns_detected": 3,
  "patterns": [
    {
      "pattern": "repeated_attacks",
      "ip_address": "192.168.1.100",
      "attack_count": 5,
      "severity": "high",
      "description": "IP 192.168.1.100 has attempted 5 attacks"
    }
  ]
}
```

### POST /detect/scan
Run a comprehensive security scan.

**Response:**
```json
{
  "scan_timestamp": "2024-01-15T10:30:45.123456",
  "scan_status": "completed",
  "threats_detected": 12,
  "patterns_found": 3,
  "risk_level": "medium",
  "recommendations": [
    "High number of active threats detected. Consider enabling stricter firewall rules."
  ]
}
```

---

## 🛡️ Defence System Endpoints

### GET /defence/status
Get defence system status.

**Response:**
```json
{
  "status": "active",
  "blocked_ips_count": 15,
  "total_blocked": 25,
  "active_threats": 12,
  "system_status": "monitoring",
  "auto_defence_enabled": true,
  "firewall_status": "active",
  "intrusion_prevention": "enabled"
}
```

### GET /defence/blocked-ips
Get all blocked IP addresses.

**Response:**
```json
{
  "total": 15,
  "blocked_ips": [
    {
      "ip_address": "192.168.1.100",
      "attack_count": 5,
      "last_attack": "2024-01-15T10:30:45.123456",
      "status": "blocked"
    }
  ]
}
```

### POST /defence/block-ip
Manually block an IP address.

**Request Body:**
```json
{
  "ip_address": "192.168.1.100",
  "reason": "Manual block - suspicious activity"
}
```

**Response:**
```json
{
  "success": true,
  "message": "IP 192.168.1.100 has been blocked",
  "ip_address": "192.168.1.100",
  "reason": "Manual block - suspicious activity"
}
```

### POST /defence/unblock-ip
Unblock an IP address.

**Request Body:**
```json
{
  "ip_address": "192.168.1.100"
}
```

**Response:**
```json
{
  "success": true,
  "message": "IP 192.168.1.100 has been unblocked",
  "ip_address": "192.168.1.100"
}
```

### POST /defence/clear-blocked
Clear all blocked IPs.

**Response:**
```json
{
  "success": true,
  "message": "Cleared 15 blocked IPs",
  "cleared_count": 15
}
```

### GET /defence/actions
Get recent defence actions.

**Response:**
```json
{
  "total_actions": 25,
  "recent_actions": [...]
}
```

### GET /defence/firewall
Get firewall status and rules.

**Response:**
```json
{
  "status": "active",
  "rules_count": 15,
  "blocked_ips": ["192.168.1.100", "10.0.0.50"],
  "allow_list": [],
  "default_policy": "deny",
  "last_update": "2024-01-15T10:30:45.123456"
}
```

### POST /defence/firewall/enable
Enable firewall.

**Response:**
```json
{
  "success": true,
  "message": "Firewall enabled",
  "status": "active"
}
```

### POST /defence/firewall/disable
Disable firewall.

**Response:**
```json
{
  "success": true,
  "message": "Firewall disabled",
  "status": "inactive"
}
```

### GET /defence/intrusion-prevention
Get Intrusion Prevention System status.

**Response:**
```json
{
  "status": "enabled",
  "threats_blocked": 25,
  "active_rules": 15,
  "detection_mode": "active",
  "last_threat_blocked": "2024-01-15T10:30:45.123456"
}
```

### POST /defence/auto-defend
Enable or disable automatic defence actions.

**Query Parameters:**
- `enable` (boolean): true to enable, false to disable

**Response:**
```json
{
  "success": true,
  "message": "Auto-defence enabled",
  "auto_defend_enabled": true
}
```

### GET /defence/statistics
Get detailed defence statistics.

**Response:**
```json
{
  "total_blocked": 25,
  "currently_blocked": 15,
  "active_threats": 12,
  "success_rate": 95.5,
  "defence_actions": 30,
  "system_status": "monitoring"
}
```

### POST /defence/emergency-lockdown
Activate emergency lockdown mode.

**Response:**
```json
{
  "success": true,
  "message": "Emergency lockdown activated",
  "newly_blocked_count": 10,
  "total_blocked": 25,
  "system_status": "lockdown"
}
```

### POST /defence/reset-defence
Reset defence system.

**Response:**
```json
{
  "success": true,
  "message": "Defence system reset",
  "cleared_blocks": 15
}
```

---

## 📊 Dashboard Endpoints

### GET /dashboard/stats
Get comprehensive dashboard statistics.

**Response:**
```json
{
  "total_attacks": 150,
  "active_threats": 12,
  "blocked_ips_count": 15,
  "total_blocked": 25,
  "total_threats_detected": 30,
  "risk_level": "medium",
  "risk_score": 45,
  "system_status": "monitoring",
  "auto_attack_enabled": true,
  "recent_attacks": 25,
  "threat_distribution": {
    "brute-force-detected": 5,
    "sql-injection-detected": 4
  },
  "uptime": "99.9%",
  "last_update": "2024-01-15T10:30:45.123456"
}
```

### GET /dashboard/timeline
Get attack history timeline.

**Response:**
```json
{
  "timeline": [
    {
      "timestamp": "2024-01-15T10:25:00.000000",
      "attack_count": 5,
      "interval": "10-5 min ago"
    }
  ],
  "total_events": 150
}
```

### GET /dashboard/overview
Get complete system overview.

**Response:**
```json
{
  "stats": {...},
  "timeline": [...],
  "top_attackers": [
    {"ip": "192.168.1.100", "attacks": 15}
  ],
  "attack_distribution": {
    "brute-force": 45,
    "sql-injection": 30
  },
  "system_health": {
    "score": 85,
    "status": "good",
    "message": "System is stable with minor threats"
  }
}
```

### GET /dashboard/metrics
Get detailed system metrics.

**Response:**
```json
{
  "total_events": 150,
  "attack_events": 120,
  "defence_events": 30,
  "detection_rate": 95.5,
  "block_rate": 85.0,
  "avg_response_time_ms": 50,
  "system_load": "45%",
  "memory_usage": "45%",
  "cpu_usage": "32%",
  "network_traffic": "1.2 GB/s"
}
```

### GET /dashboard/alerts
Get active security alerts.

**Response:**
```json
{
  "total_alerts": 3,
  "alerts": [
    {
      "level": "critical",
      "message": "5 critical threats detected",
      "timestamp": "2024-01-15T10:30:45.123456",
      "action_required": true
    }
  ]
}
```

### GET /dashboard/real-time
Get real-time dashboard data.

**Response:**
```json
{
  "timestamp": "2024-01-15T10:30:45.123456",
  "stats": {...},
  "recent_logs": [...],
  "recent_threats": [...],
  "system_health": {...}
}
```

### GET /dashboard/reports/summary
Generate summary report.

**Response:**
```json
{
  "report_generated": "2024-01-15T10:30:45.123456",
  "period": "All time",
  "summary": {
    "total_attacks": 150,
    "total_threats": 30,
    "total_blocked": 25,
    "current_risk": "medium"
  },
  "attack_breakdown": {...},
  "severity_breakdown": {...},
  "top_attacking_ips": [...],
  "recommendations": [...]
}
```

### GET /dashboard/charts/attacks-over-time
Get data for attacks over time chart.

**Response:**
```json
{
  "chart_type": "line",
  "data": [
    {"hour": "09:00", "attacks": 5},
    {"hour": "10:00", "attacks": 8}
  ]
}
```

### GET /dashboard/charts/attack-types
Get data for attack types pie chart.

**Response:**
```json
{
  "chart_type": "pie",
  "data": [
    {"type": "brute-force", "count": 45},
    {"type": "sql-injection", "count": 30}
  ]
}
```

### GET /dashboard/charts/risk-level
Get risk level history.

**Response:**
```json
{
  "chart_type": "area",
  "current_risk": "medium",
  "risk_score": 45,
  "history": [
    {"time": "1h ago", "score": 15},
    {"time": "now", "score": 45}
  ]
}
```

---

## 🏥 System Endpoints

### GET /
Root endpoint.

**Response:**
```json
{
  "message": "🛡️ AI Cyber Guardian API",
  "status": "online",
  "version": "1.0.0",
  "docs": "/docs"
}
```

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "system_status": "monitoring",
  "total_attacks": 150,
  "active_threats": 12,
  "blocked_ips": 15
}
```

---

## 📋 Common Response Codes

- `200 OK`: Request successful
- `400 Bad Request`: Invalid request parameters
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

## 🔐 Authentication

Currently, the API is open. For production, implement API key authentication (see DEPLOYMENT.md).

## 🌐 CORS

CORS is enabled for all origins in development. Update for production (see DEPLOYMENT.md).

---

For interactive API documentation, visit: `http://localhost:8000/docs`
