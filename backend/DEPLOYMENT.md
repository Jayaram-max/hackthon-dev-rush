# 🚀 Deployment Guide

## Quick Start (Development)

### Windows
```bash
cd backend
start.bat
```

### Linux/Mac
```bash
cd backend
chmod +x start.sh
./start.sh
```

### Manual Start
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## 🧪 Testing

After starting the server, run the test suite:

```bash
python test_api.py
```

Or test manually:
```bash
curl http://localhost:8000/api/health
```

## 📦 Production Deployment

### Option 1: Docker (Recommended)

Create `Dockerfile`:
```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build and run:
```bash
docker build -t cyber-guardian-backend .
docker run -p 8000:8000 cyber-guardian-backend
```

### Option 2: Gunicorn + Uvicorn Workers

Install gunicorn:
```bash
pip install gunicorn
```

Run with multiple workers:
```bash
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

### Option 3: Systemd Service (Linux)

Create `/etc/systemd/system/cyber-guardian.service`:
```ini
[Unit]
Description=Cyber Guardian API
After=network.target

[Service]
User=www-data
WorkingDirectory=/path/to/backend
Environment="PATH=/path/to/backend/venv/bin"
ExecStart=/path/to/backend/venv/bin/uvicorn main:app --host 0.0.0.0 --port 8000

[Install]
WantedBy=multi-user.target
```

Enable and start:
```bash
sudo systemctl enable cyber-guardian
sudo systemctl start cyber-guardian
```

## 🌐 Nginx Reverse Proxy

Create `/etc/nginx/sites-available/cyber-guardian`:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /api/logs/ws {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_read_timeout 86400;
    }
}
```

Enable:
```bash
sudo ln -s /etc/nginx/sites-available/cyber-guardian /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## 🔒 Security Considerations

### 1. CORS Configuration

Update `main.py` for production:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-frontend-domain.com"],  # Specific origins
    allow_credentials=True,
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["*"],
)
```

### 2. Rate Limiting

Install slowapi:
```bash
pip install slowapi
```

Add to `main.py`:
```python
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

@app.get("/api/attack/brute-force")
@limiter.limit("10/minute")
async def simulate_brute_force(request: Request):
    # ... existing code
```

### 3. API Key Authentication

Add authentication middleware:
```python
from fastapi import Security, HTTPException
from fastapi.security import APIKeyHeader

API_KEY = "your-secret-api-key"
api_key_header = APIKeyHeader(name="X-API-Key")

async def verify_api_key(api_key: str = Security(api_key_header)):
    if api_key != API_KEY:
        raise HTTPException(status_code=403, detail="Invalid API Key")
    return api_key
```

## 📊 Monitoring

### Health Check Endpoint

Already available at:
```
GET /api/health
```

### Logging

Add logging configuration:
```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('cyber_guardian.log'),
        logging.StreamHandler()
    ]
)
```

### Metrics

Install prometheus client:
```bash
pip install prometheus-fastapi-instrumentator
```

Add to `main.py`:
```python
from prometheus_fastapi_instrumentator import Instrumentator

Instrumentator().instrument(app).expose(app)
```

## 🔧 Environment Variables

Create `.env` file:
```env
HOST=0.0.0.0
PORT=8000
RELOAD=False
CORS_ORIGINS=https://your-domain.com
LOG_LEVEL=INFO
API_KEY=your-secret-key
```

Load in `main.py`:
```python
from dotenv import load_dotenv
import os

load_dotenv()

HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", 8000))
```

## 🐳 Docker Compose

Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  backend:
    build: .
    ports:
      - "8000:8000"
    environment:
      - HOST=0.0.0.0
      - PORT=8000
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3
```

Run:
```bash
docker-compose up -d
```

## ☁️ Cloud Deployment

### Heroku

Create `Procfile`:
```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

Deploy:
```bash
heroku create cyber-guardian-api
git push heroku main
```

### AWS EC2

1. Launch EC2 instance (Ubuntu)
2. Install dependencies:
```bash
sudo apt update
sudo apt install python3-pip python3-venv nginx
```

3. Clone and setup:
```bash
git clone your-repo
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

4. Setup systemd service (see above)
5. Configure Nginx (see above)

### DigitalOcean App Platform

Create `app.yaml`:
```yaml
name: cyber-guardian-api
services:
- name: api
  github:
    repo: your-username/your-repo
    branch: main
    deploy_on_push: true
  run_command: uvicorn main:app --host 0.0.0.0 --port 8080
  http_port: 8080
  instance_count: 1
  instance_size_slug: basic-xxs
```

## 🔍 Troubleshooting

### Port Already in Use
```bash
# Find process using port 8000
lsof -i :8000  # Mac/Linux
netstat -ano | findstr :8000  # Windows

# Kill process
kill -9 <PID>  # Mac/Linux
taskkill /PID <PID> /F  # Windows
```

### Module Not Found
```bash
pip install -r requirements.txt --force-reinstall
```

### WebSocket Connection Failed
- Check firewall settings
- Ensure Nginx WebSocket configuration is correct
- Verify CORS settings

### High Memory Usage
- Reduce MAX_LOGS in state.py
- Reduce MAX_THREATS in state.py
- Implement log rotation

## 📈 Performance Optimization

### 1. Enable Caching
```python
from fastapi_cache import FastAPICache
from fastapi_cache.backends.inmemory import InMemoryBackend

@app.on_event("startup")
async def startup():
    FastAPICache.init(InMemoryBackend())
```

### 2. Connection Pooling
Already handled by uvicorn/FastAPI

### 3. Async Operations
All endpoints are already async

### 4. Load Balancing
Use multiple uvicorn workers:
```bash
uvicorn main:app --workers 4
```

## 📝 Maintenance

### Backup State (if needed)
```python
import pickle

# Save state
with open('state_backup.pkl', 'wb') as f:
    pickle.dump(system_state, f)

# Restore state
with open('state_backup.pkl', 'rb') as f:
    system_state = pickle.load(f)
```

### Clear Logs
```bash
curl -X DELETE http://localhost:8000/api/logs/clear
```

### Reset System
```bash
curl -X POST http://localhost:8000/api/defence/reset-defence
```

## 🎯 Production Checklist

- [ ] Update CORS origins to specific domains
- [ ] Enable HTTPS/SSL
- [ ] Add rate limiting
- [ ] Implement API key authentication
- [ ] Setup logging and monitoring
- [ ] Configure firewall rules
- [ ] Setup automated backups
- [ ] Enable health checks
- [ ] Configure auto-restart on failure
- [ ] Setup error alerting
- [ ] Document API endpoints
- [ ] Load test the API
- [ ] Setup CI/CD pipeline

---

Need help? Check the README.md or INTEGRATION.md files!
