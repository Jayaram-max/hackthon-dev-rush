# 🎮 Cyber Guardian - Demo Guide

## Quick Start

### 1. Start the Backend
```bash
cd "dev rush/backend"
python main.py
```
The backend will start on `http://localhost:8000`

### 2. Start the Frontend
```bash
cd "dev rush"
npm run dev
```
The frontend will start on `http://localhost:5173`

## 🎯 Demo Features

### Attack Simulator Page
- **RUN ATTACK Button**: Simulates different attack types (SQL Injection, XSS, DDoS, etc.)
- **AUTO MODE Button**: Enables automatic attack generation every 3 seconds
- **Attack Types**: Select from dropdown (SQL Injection, XSS, DDoS, Brute Force, Port Scan)
- **Real-time Logs**: See attacks appear in the execution log
- **Live Stats**: Watch attack counts and threat levels update

### Threat Detection Page
- **Security Scan Button** (🔍): Runs comprehensive threat detection
  - Detects brute force attempts
  - Identifies SQL injection patterns
  - Finds anomalies and coordinated attacks
  - Provides security recommendations
- **Threat Feed**: Shows all active threats with confidence scores
- **ANALYZE Button**: Click on any threat to see details
- **RESOLVE THREAT Button**: Marks threat as resolved and removes it
- **QUARANTINE Button**: Blocks the attacking IP address
- **Auto-refresh**: Threats update every 3 seconds

### Defence System Page
- **EMERGENCY LOCKDOWN Button**: Blocks ALL attacking IPs immediately
  - Shows confirmation dialog before activation
  - Displays newly blocked count
  - Updates stats in real-time
- **Live Stats**: 
  - IPs Blocked count
  - Total Blocked count
  - Active Threats count
- **Automated Actions Log**: Shows recent defence actions
- **Success Rate**: Displays threat neutralization percentage
- **Auto-refresh**: Stats update every 3 seconds

### Dashboard Page
- **START SIMULATION Button**: Navigates to Attack Simulator
- **Live Stats Grid**: Shows total attacks, active threats, blocked IPs, risk score
- **Terminal Logs**: Real-time system events
- **Auto-refresh**: All data updates every 3 seconds

## 🎬 Demo Flow

1. **Start on Dashboard** - See the overview
2. **Go to Attack Simulator** - Run some attacks or enable AUTO MODE
3. **Go to Threat Detection** - Click "Security Scan" to detect threats
4. **Analyze Threats** - Click on threats to see details
5. **Take Action** - Resolve threats or quarantine IPs
6. **Go to Defence System** - See defence statistics
7. **Emergency Response** - Try the EMERGENCY LOCKDOWN button

## 🔥 Cool Demo Scenarios

### Scenario 1: Automated Attack Response
1. Go to Attack Simulator
2. Enable AUTO MODE
3. Go to Threat Detection
4. Click Security Scan every few seconds
5. Watch threats appear and get auto-blocked

### Scenario 2: Manual Threat Management
1. Run 3-4 different attacks manually
2. Go to Threat Detection
3. Run Security Scan
4. Click on each threat to analyze
5. Resolve or quarantine each one

### Scenario 3: Emergency Lockdown
1. Enable AUTO MODE for 30 seconds
2. Go to Defence System
3. Click EMERGENCY LOCKDOWN
4. See all attacking IPs get blocked instantly

## 📊 What to Watch

- **Attack counts** increase in real-time
- **Threat severity** changes based on attack patterns
- **IP blocking** happens automatically for critical threats
- **Logs** show detailed attack information
- **Stats** update across all pages
- **Risk level** escalates with more attacks

## 🎨 Visual Feedback

- ✅ Green alerts = Success
- ⚠️ Yellow/Orange = Warning
- 🚨 Red = Critical
- 🔴 Auto Mode Active = Red button
- 🟢 System Secure = Green status

## 🐛 Troubleshooting

If buttons don't work:
1. Check backend is running on port 8000
2. Check frontend is running on port 5173
3. Open browser console (F12) for errors
4. Verify CORS is enabled in backend

## 🎯 API Endpoints Being Used

- `POST /api/attack/{type}` - Simulate attacks
- `POST /api/attack/auto-mode` - Toggle auto mode
- `GET /api/detect/threats` - Get active threats
- `POST /api/detect/scan` - Run security scan
- `POST /api/detect/threats/{id}/resolve` - Resolve threat
- `POST /api/defence/block-ip` - Block IP
- `POST /api/defence/emergency-lockdown` - Emergency lockdown
- `GET /api/defence/statistics` - Get defence stats
- `GET /api/logs/recent` - Get recent logs
- `GET /api/dashboard/stats` - Get dashboard stats

Enjoy the demo! 🚀
