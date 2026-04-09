# ⚡ Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### Step 2: Start Server
```bash
uvicorn main:app --reload
```

### Step 3: Test API
Open browser: `http://localhost:8000/docs`

---

## 🎯 Common Tasks

### Simulate an Attack
```bash
curl -X POST http://localhost:8000/api/attack/brute-force
```

### Enable Auto-Attack Mode
```bash
curl -X POST "http://localhost:8000/api/attack/auto-mode?enable=true"
```

### Get Dashboard Stats
```bash
curl http://localhost:8000/api/dashboard/stats
```

### View Recent Logs
```bash
curl http://localhost:8000/api/logs/recent
```

### Get Blocked IPs
```bash
curl http://localhost:8000/api/defence/blocked-ips
```

### Run Security Scan
```bash
curl -X POST http://localhost:8000/api/detect/scan
```

### Emergency Lockdown
```bash
curl -X POST http://localhost:8000/api/defence/emergency-lockdown
```

---

## 🔥 Demo Workflow

```bash
# 1. Start auto-attack mode
curl -X POST "http://localhost:8000/api/attack/auto-mode?enable=true"

# 2. Wait 10 seconds for attacks to generate

# 3. Check dashboard
curl http://localhost:8000/api/dashboard/overview

# 4. Run detection
curl http://localhost:8000/api/detect

# 5. View blocked IPs
curl http://localhost:8000/api/defence/blocked-ips

# 6. Stop auto-attack
curl -X POST "http://localhost:8000/api/attack/auto-mode?enable=false"
```

---

## 📊 Key Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/attack/brute-force` | POST | Simulate brute force |
| `/api/attack/auto-mode` | POST | Toggle auto-attack |
| `/api/logs/recent` | GET | Get recent logs |
| `/api/logs/ws` | WS | Real-time logs |
| `/api/detect` | GET | Run detection |
| `/api/detect/scan` | POST | Security scan |
| `/api/defence/status` | GET | Defence status |
| `/api/defence/blocked-ips` | GET | Blocked IPs |
| `/api/dashboard/stats` | GET | Dashboard stats |
| `/api/dashboard/overview` | GET | Full overview |

---

## 🌐 WebSocket Example

```javascript
const ws = new WebSocket('ws://localhost:8000/api/logs/ws');

ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    console.log('New log:', data);
};
```

---

## 🐛 Troubleshooting

### Port 8000 in use?
```bash
# Kill process on port 8000
lsof -i :8000  # Find PID
kill -9 <PID>  # Kill it
```

### Module not found?
```bash
pip install -r requirements.txt --force-reinstall
```

### Can't connect from frontend?
Check CORS settings in `main.py`

---

## 📚 More Info

- Full API Docs: `API_DOCS.md`
- Integration Guide: `INTEGRATION.md`
- Deployment Guide: `DEPLOYMENT.md`
- Interactive Docs: `http://localhost:8000/docs`

---

**Ready to go! 🛡️**
