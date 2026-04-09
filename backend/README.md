# 🛡️ AI Cyber Guardian - Backend API

Complete FastAPI backend for Smart Attack & Defence Simulator with real-time monitoring, threat detection, and automated defence.

## 🚀 Features

- **Attack Simulation**: Multiple attack types (Brute Force, SQL Injection, Port Scan, DDoS, XSS)
- **Real-time Logging**: WebSocket support for live log streaming
- **Threat Detection**: Rule-based and pattern-based detection engine
- **Automated Defence**: Auto-blocking, firewall management, intrusion prevention
- **Risk Management**: Dynamic risk scoring and system status
- **Dashboard APIs**: Comprehensive statistics, charts, and reports
- **In-Memory Storage**: No database required - uses Python data structures

## 📁 Project Structure

```
backend/
├── main.py                 # FastAPI application entry point
├── core/
│   ├── state.py           # Global in-memory state management
│   ├── utils.py           # Utility functions
│   └── background_tasks.py # Background task management
├── routers/
│   ├── attack.py          # Attack simulation endpoints
│   ├── logs.py            # Log management & WebSocket
│   ├── detection.py       # Threat detection engine
│   ├── defence.py         # Defence system endpoints
│   └── dashboard.py       # Dashboard statistics & charts
└── requirements.txt       # Python dependencies
```

## 🔧 Installation

1. **Create virtual environment**:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. **Install dependencies**:
```bash
pip install -r requirements.txt
```

## ▶️ Running the Server

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Or run directly:
```bash
python main.py
```

Server will start at: `http://localhost:8000`

API Documentation: `http://localhost:8000/docs`

## 📡 API Endpoints

### Attack Simulation
- `POST /api/attack/brute-force` - Simulate brute force attack
- `POST /api/attack/sql-injection` - Simulate SQL injection
- `POST /api/attack/port-scan` - Simulate port scanning
- `POST /api/attack/ddos` - Simulate DDoS attack
- `POST /api/attack/xss` - Simulate XSS attack
- `POST /api/attack/random` - Random attack type
- `POST /api/attack/auto-mode` - Enable/disable auto-attack mode

### Logs
- `GET /api/logs` - Get all logs
- `GET /api/logs/recent` - Get recent logs (last 10)
- `GET /api/logs/filter` - Filter logs by criteria
- `GET /api/logs/stats` - Get log statistics
- `WS /api/logs/ws` - WebSocket for real-time logs
- `DELETE /api/logs/clear` - Clear all logs

### Threat Detection
- `GET /api/detect` - Run threat detection
- `GET /api/detect/threats` - Get active threats
- `GET /api/detect/analysis` - Get threat analysis
- `GET /api/detect/patterns` - Detect attack patterns
- `POST /api/detect/scan` - Run security scan
- `POST /api/detect/threats/{id}/resolve` - Resolve threat

### Defence System
- `GET /api/defence/status` - Get defence status
- `GET /api/defence/blocked-ips` - Get blocked IPs
- `POST /api/defence/block-ip` - Block an IP
- `POST /api/defence/unblock-ip` - Unblock an IP
- `POST /api/defence/emergency-lockdown` - Emergency lockdown
- `GET /api/defence/statistics` - Defence statistics

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/timeline` - Get attack timeline
- `GET /api/dashboard/overview` - Complete system overview
- `GET /api/dashboard/metrics` - System metrics
- `GET /api/dashboard/alerts` - Active alerts
- `GET /api/dashboard/real-time` - Real-time data
- `GET /api/dashboard/reports/summary` - Summary report
- `GET /api/dashboard/charts/*` - Chart data endpoints

## 🔥 Quick Start Examples

### 1. Simulate an Attack
```bash
curl -X POST http://localhost:8000/api/attack/brute-force
```

### 2. Enable Auto-Attack Mode
```bash
curl -X POST "http://localhost:8000/api/attack/auto-mode?enable=true"
```

### 3. Get Dashboard Stats
```bash
curl http://localhost:8000/api/dashboard/stats
```

### 4. Run Threat Detection
```bash
curl http://localhost:8000/api/detect
```

### 5. Get Blocked IPs
```bash
curl http://localhost:8000/api/defence/blocked-ips
```

## 🌐 WebSocket Connection

Connect to real-time log streaming:

```javascript
const ws = new WebSocket('ws://localhost:8000/api/logs/ws');

ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    console.log('New log:', data);
};
```

## 🎯 System Behavior

The system follows this pipeline:

```
Attack → Log → Detect → Defend → Update Dashboard
```

1. **Attack**: Simulated attacks generate events
2. **Log**: All events are logged with timestamps
3. **Detect**: Detection engine identifies threats
4. **Defend**: Auto-blocking and defence actions
5. **Dashboard**: Real-time updates to statistics

## 🔐 Security Features

- **Auto-blocking**: IPs with 3+ attacks are automatically blocked
- **Pattern Detection**: Identifies coordinated attacks
- **Risk Scoring**: Dynamic risk level calculation
- **Emergency Lockdown**: One-click security lockdown
- **Real-time Monitoring**: WebSocket-based live updates

## 📊 Risk Levels

- **Low** (0-29): System secure
- **Medium** (30-59): Monitoring required
- **High** (60-99): Under attack
- **Critical** (100+): Maximum threat level

## 🧪 Testing

Access the interactive API documentation:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## 🔄 Background Tasks

The system runs continuous background tasks:
- **Auto-attack generator**: Generates attacks when enabled
- **Risk decay**: Gradually reduces risk score
- **Threat cleanup**: Removes old resolved threats

## 💡 Tips

1. Enable auto-attack mode for continuous simulation
2. Use WebSocket for real-time monitoring
3. Check `/api/dashboard/overview` for complete system state
4. Use `/api/detect/scan` for comprehensive security scan
5. Emergency lockdown blocks all attacking IPs instantly

## 🚨 Important Notes

- **No Database**: All data is in-memory (resets on restart)
- **CORS Enabled**: Configured for frontend integration
- **Production Ready**: Includes proper error handling and logging
- **Scalable**: Efficient data structures and background tasks

## 📝 License

MIT License - Feel free to use for your project!

---

Built with ❤️ using FastAPI
