# Frontend Integration Guide

## 🔗 Connecting Frontend to Backend

### Base Configuration

```javascript
// config.js
export const API_BASE_URL = 'http://localhost:8000/api';
export const WS_BASE_URL = 'ws://localhost:8000/api';
```

## 📡 API Integration Examples

### 1. Attack Simulator Component

```javascript
// AttackSimulator.jsx
import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

// Simulate specific attack
const simulateAttack = async (attackType) => {
  try {
    const response = await axios.post(`${API_URL}/attack/${attackType}`);
    return response.data;
  } catch (error) {
    console.error('Attack simulation failed:', error);
  }
};

// Enable auto-attack mode
const toggleAutoMode = async (enable) => {
  try {
    const response = await axios.post(
      `${API_URL}/attack/auto-mode?enable=${enable}`
    );
    return response.data;
  } catch (error) {
    console.error('Auto-mode toggle failed:', error);
  }
};

// Usage
<button onClick={() => simulateAttack('brute-force')}>
  Simulate Brute Force
</button>
```

### 2. Dashboard Component

```javascript
// Dashboard.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/dashboard/stats');
        setStats(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    fetchStats();
    
    // Refresh every 5 seconds
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>System Statistics</h2>
      <div>Total Attacks: {stats.total_attacks}</div>
      <div>Active Threats: {stats.active_threats}</div>
      <div>Blocked IPs: {stats.blocked_ips_count}</div>
      <div>Risk Level: {stats.risk_level}</div>
      <div>System Status: {stats.system_status}</div>
    </div>
  );
};
```

### 3. Real-time Logs with WebSocket

```javascript
// LogsEvents.jsx
import { useState, useEffect } from 'react';

const LogsEvents = () => {
  const [logs, setLogs] = useState([]);
  const [ws, setWs] = useState(null);

  useEffect(() => {
    // Connect to WebSocket
    const websocket = new WebSocket('ws://localhost:8000/api/logs/ws');

    websocket.onopen = () => {
      console.log('WebSocket connected');
    };

    websocket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.type === 'initial') {
        setLogs(data.logs);
      } else if (data.type === 'new_log') {
        setLogs(prev => [data.log, ...prev].slice(0, 100)); // Keep last 100
      }
    };

    websocket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    websocket.onclose = () => {
      console.log('WebSocket disconnected');
    };

    setWs(websocket);

    return () => {
      websocket.close();
    };
  }, []);

  return (
    <div>
      <h2>Real-time Logs</h2>
      <div className="logs-container">
        {logs.map((log, index) => (
          <div key={index} className={`log-entry ${log.severity}`}>
            <span className="timestamp">{log.timestamp}</span>
            <span className="type">{log.attack_type}</span>
            <span className="message">{log.message}</span>
            <span className="ip">{log.ip_address}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
```

### 4. Threat Detection Component

```javascript
// ThreatDetection.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

const ThreatDetection = () => {
  const [threats, setThreats] = useState([]);
  const [analysis, setAnalysis] = useState(null);

  const runDetection = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/detect');
      setThreats(response.data.active_threats);
    } catch (error) {
      console.error('Detection failed:', error);
    }
  };

  const runSecurityScan = async () => {
    try {
      const response = await axios.post('http://localhost:8000/api/detect/scan');
      setAnalysis(response.data);
    } catch (error) {
      console.error('Scan failed:', error);
    }
  };

  const resolveThreat = async (threatId) => {
    try {
      await axios.post(`http://localhost:8000/api/detect/threats/${threatId}/resolve`);
      runDetection(); // Refresh threats
    } catch (error) {
      console.error('Resolve failed:', error);
    }
  };

  useEffect(() => {
    runDetection();
    const interval = setInterval(runDetection, 10000); // Every 10 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>Threat Detection</h2>
      <button onClick={runSecurityScan}>Run Security Scan</button>
      
      <div className="threats-list">
        {threats.map(threat => (
          <div key={threat.threat_id} className="threat-card">
            <h3>{threat.threat_type}</h3>
            <p>IP: {threat.ip_address}</p>
            <p>Severity: {threat.severity}</p>
            <p>Detected: {threat.detected_at}</p>
            <button onClick={() => resolveThreat(threat.threat_id)}>
              Resolve
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
```

### 5. Defence System Component

```javascript
// DefenceSystem.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

const DefenceSystem = () => {
  const [blockedIPs, setBlockedIPs] = useState([]);
  const [defenceStats, setDefenceStats] = useState(null);

  const fetchBlockedIPs = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/defence/blocked-ips');
      setBlockedIPs(response.data.blocked_ips);
    } catch (error) {
      console.error('Failed to fetch blocked IPs:', error);
    }
  };

  const fetchDefenceStats = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/defence/statistics');
      setDefenceStats(response.data);
    } catch (error) {
      console.error('Failed to fetch defence stats:', error);
    }
  };

  const blockIP = async (ip, reason) => {
    try {
      await axios.post('http://localhost:8000/api/defence/block-ip', {
        ip_address: ip,
        reason: reason
      });
      fetchBlockedIPs();
    } catch (error) {
      console.error('Failed to block IP:', error);
    }
  };

  const unblockIP = async (ip) => {
    try {
      await axios.post('http://localhost:8000/api/defence/unblock-ip', {
        ip_address: ip
      });
      fetchBlockedIPs();
    } catch (error) {
      console.error('Failed to unblock IP:', error);
    }
  };

  const emergencyLockdown = async () => {
    try {
      const response = await axios.post('http://localhost:8000/api/defence/emergency-lockdown');
      alert(response.data.message);
      fetchBlockedIPs();
    } catch (error) {
      console.error('Lockdown failed:', error);
    }
  };

  useEffect(() => {
    fetchBlockedIPs();
    fetchDefenceStats();
    
    const interval = setInterval(() => {
      fetchBlockedIPs();
      fetchDefenceStats();
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>Defence System</h2>
      
      {defenceStats && (
        <div className="stats">
          <div>Total Blocked: {defenceStats.total_blocked}</div>
          <div>Success Rate: {defenceStats.success_rate}%</div>
          <div>Active Threats: {defenceStats.active_threats}</div>
        </div>
      )}

      <button onClick={emergencyLockdown} className="emergency-btn">
        🚨 Emergency Lockdown
      </button>

      <div className="blocked-ips-list">
        <h3>Blocked IPs ({blockedIPs.length})</h3>
        {blockedIPs.map(item => (
          <div key={item.ip_address} className="ip-card">
            <span>{item.ip_address}</span>
            <span>Attacks: {item.attack_count}</span>
            <button onClick={() => unblockIP(item.ip_address)}>
              Unblock
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
```

## 🎨 Complete API Service Class

```javascript
// services/api.js
import axios from 'axios';

const API_BASE = 'http://localhost:8000/api';

class CyberGuardianAPI {
  // Attack endpoints
  async simulateAttack(type) {
    return axios.post(`${API_BASE}/attack/${type}`);
  }

  async toggleAutoMode(enable) {
    return axios.post(`${API_BASE}/attack/auto-mode?enable=${enable}`);
  }

  // Logs endpoints
  async getLogs() {
    return axios.get(`${API_BASE}/logs`);
  }

  async getRecentLogs(limit = 10) {
    return axios.get(`${API_BASE}/logs/recent?limit=${limit}`);
  }

  async clearLogs() {
    return axios.delete(`${API_BASE}/logs/clear`);
  }

  // Detection endpoints
  async runDetection() {
    return axios.get(`${API_BASE}/detect`);
  }

  async getThreats() {
    return axios.get(`${API_BASE}/detect/threats`);
  }

  async runSecurityScan() {
    return axios.post(`${API_BASE}/detect/scan`);
  }

  async resolveThreat(threatId) {
    return axios.post(`${API_BASE}/detect/threats/${threatId}/resolve`);
  }

  // Defence endpoints
  async getDefenceStatus() {
    return axios.get(`${API_BASE}/defence/status`);
  }

  async getBlockedIPs() {
    return axios.get(`${API_BASE}/defence/blocked-ips`);
  }

  async blockIP(ip, reason) {
    return axios.post(`${API_BASE}/defence/block-ip`, { ip_address: ip, reason });
  }

  async unblockIP(ip) {
    return axios.post(`${API_BASE}/defence/unblock-ip`, { ip_address: ip });
  }

  async emergencyLockdown() {
    return axios.post(`${API_BASE}/defence/emergency-lockdown`);
  }

  // Dashboard endpoints
  async getDashboardStats() {
    return axios.get(`${API_BASE}/dashboard/stats`);
  }

  async getTimeline() {
    return axios.get(`${API_BASE}/dashboard/timeline`);
  }

  async getOverview() {
    return axios.get(`${API_BASE}/dashboard/overview`);
  }

  async getAlerts() {
    return axios.get(`${API_BASE}/dashboard/alerts`);
  }

  async getRealTimeData() {
    return axios.get(`${API_BASE}/dashboard/real-time`);
  }
}

export default new CyberGuardianAPI();
```

## 🔌 WebSocket Hook

```javascript
// hooks/useWebSocket.js
import { useState, useEffect, useRef } from 'react';

export const useWebSocket = (url) => {
  const [data, setData] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const ws = useRef(null);

  useEffect(() => {
    ws.current = new WebSocket(url);

    ws.current.onopen = () => {
      console.log('WebSocket connected');
      setIsConnected(true);
    };

    ws.current.onmessage = (event) => {
      const message = JSON.parse(event.data);
      setData(message);
    };

    ws.current.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    ws.current.onclose = () => {
      console.log('WebSocket disconnected');
      setIsConnected(false);
    };

    return () => {
      ws.current?.close();
    };
  }, [url]);

  const sendMessage = (message) => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(message));
    }
  };

  return { data, isConnected, sendMessage };
};

// Usage
const { data, isConnected } = useWebSocket('ws://localhost:8000/api/logs/ws');
```

## 🚀 Quick Start

1. **Start Backend**:
```bash
cd backend
uvicorn main:app --reload
```

2. **Install Axios in Frontend**:
```bash
npm install axios
```

3. **Update Frontend API calls** to use `http://localhost:8000/api`

4. **Test Connection**:
```javascript
axios.get('http://localhost:8000/api/health')
  .then(res => console.log('Backend connected:', res.data))
  .catch(err => console.error('Backend not available:', err));
```

## 📊 Response Examples

### Dashboard Stats Response
```json
{
  "total_attacks": 45,
  "active_threats": 8,
  "blocked_ips_count": 12,
  "risk_level": "medium",
  "risk_score": 45,
  "system_status": "monitoring",
  "auto_attack_enabled": true
}
```

### Attack Response
```json
{
  "success": true,
  "message": "Brute force attack in progress from 192.168.1.100",
  "attack_type": "brute-force",
  "ip_address": "192.168.1.100",
  "timestamp": "2024-01-15T10:30:45.123456"
}
```

### Threat Response
```json
{
  "threat_id": "THR-0001",
  "threat_type": "brute-force-detected",
  "ip_address": "192.168.1.100",
  "detected_at": "2024-01-15T10:30:45.123456",
  "severity": "high",
  "status": "active"
}
```

## 🎯 Best Practices

1. **Error Handling**: Always wrap API calls in try-catch
2. **Loading States**: Show loading indicators during API calls
3. **Auto-refresh**: Use intervals for real-time data (5-10 seconds)
4. **WebSocket**: Use for logs and real-time updates
5. **Cleanup**: Clear intervals and close WebSockets on unmount

---

Happy Coding! 🛡️
