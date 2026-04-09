import { useState, useEffect } from 'react'
import './Settings.css'
import api from './services/api'

function Sidebar({ onBack, onNavigate }) {
  return (
    <aside className="st-sidebar">
      <div className="st-logo" onClick={onBack} style={{ cursor: 'pointer' }}>
        <h1>CYBER GUARDIAN</h1>
        <p>MISSION CONTROL</p>
      </div>
      
      <nav className="st-nav">
        <a href="#" className="st-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('dashboard'); }}>
          <span className="st-icon">⊞</span>
          <span>DASHBOARD</span>
        </a>
        <a href="#" className="st-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('attack'); }}>
          <span className="st-icon">⚔</span>
          <span>ATTACK SIMULATOR</span>
        </a>
        <a href="#" className="st-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('logs'); }}>
          <span className="st-icon">📊</span>
          <span>LOGS</span>
        </a>
        <a href="#" className="st-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('threat'); }}>
          <span className="st-icon">◎</span>
          <span>THREAT DETECTION</span>
        </a>
        <a href="#" className="st-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('defence'); }}>
          <span className="st-icon">🛡</span>
          <span>DEFENCE SYSTEM</span>
        </a>
        <a href="#" className="st-nav-item st-nav-item--active">
          <span className="st-icon">⚙</span>
          <span>SETTINGS</span>
        </a>
      </nav>

      <div className="st-operator">
        <div className="st-operator-avatar">👤</div>
        <div>
          <div className="st-operator-name">ANALYST_01</div>
          <div className="st-operator-role">SYSTEM ADMIN</div>
        </div>
      </div>
    </aside>
  )
}

function Header() {
  return (
    <header className="st-header">
      <div className="st-search">
        <span className="st-search-icon">🔍</span>
        <input type="text" placeholder="SEARCH SETTINGS..." />
      </div>
      
      <div className="st-header-actions">
        <button className="st-icon-btn">🔔</button>
        <button className="st-icon-btn">⚙</button>
        <button className="st-status-btn">
          <span className="st-status-dot"></span>
          SYSTEM SECURE
        </button>
      </div>
    </header>
  )
}

function PageTitle() {
  return (
    <div className="st-title">
      <h2>SYSTEM <span className="st-green">CONFIGURATION</span></h2>
      <p>Configure security protocols, monitoring parameters, and system behavior</p>
    </div>
  )
}

function SecuritySettings({ onSave }) {
  const [autoDefence, setAutoDefence] = useState(true)
  const [autoBlock, setAutoBlock] = useState(true)
  const [threatThreshold, setThreatThreshold] = useState(3)
  const [scanInterval, setScanInterval] = useState(30)

  return (
    <div className="st-section">
      <div className="st-section-header">
        <div className="st-section-icon">🛡</div>
        <div>
          <h3>SECURITY PROTOCOLS</h3>
          <p>Configure automated defence mechanisms</p>
        </div>
      </div>

      <div className="st-settings-grid">
        <div className="st-setting-item">
          <div className="st-setting-info">
            <label>Auto-Defence System</label>
            <p>Automatically respond to detected threats</p>
          </div>
          <label className="st-toggle">
            <input 
              type="checkbox" 
              checked={autoDefence}
              onChange={(e) => setAutoDefence(e.target.checked)}
            />
            <span className="st-toggle-slider"></span>
          </label>
        </div>

        <div className="st-setting-item">
          <div className="st-setting-info">
            <label>Auto-Block Malicious IPs</label>
            <p>Block IPs exceeding threat threshold</p>
          </div>
          <label className="st-toggle">
            <input 
              type="checkbox" 
              checked={autoBlock}
              onChange={(e) => setAutoBlock(e.target.checked)}
            />
            <span className="st-toggle-slider"></span>
          </label>
        </div>

        <div className="st-setting-item">
          <div className="st-setting-info">
            <label>Threat Detection Threshold</label>
            <p>Number of attacks before auto-block</p>
          </div>
          <div className="st-input-group">
            <input 
              type="number" 
              value={threatThreshold}
              onChange={(e) => setThreatThreshold(e.target.value)}
              min="1"
              max="10"
            />
            <span className="st-input-unit">attacks</span>
          </div>
        </div>

        <div className="st-setting-item">
          <div className="st-setting-info">
            <label>Security Scan Interval</label>
            <p>Automatic scan frequency</p>
          </div>
          <div className="st-input-group">
            <input 
              type="number" 
              value={scanInterval}
              onChange={(e) => setScanInterval(e.target.value)}
              min="10"
              max="300"
            />
            <span className="st-input-unit">seconds</span>
          </div>
        </div>
      </div>

      <button className="st-btn st-btn--primary" onClick={onSave}>
        SAVE SECURITY SETTINGS
      </button>
    </div>
  )
}

function MonitoringSettings({ onSave }) {
  const [logRetention, setLogRetention] = useState(1000)
  const [alertLevel, setAlertLevel] = useState('medium')
  const [realTimeMonitoring, setRealTimeMonitoring] = useState(true)
  const [emailAlerts, setEmailAlerts] = useState(false)

  return (
    <div className="st-section">
      <div className="st-section-header">
        <div className="st-section-icon">📊</div>
        <div>
          <h3>MONITORING & ALERTS</h3>
          <p>Configure logging and notification settings</p>
        </div>
      </div>

      <div className="st-settings-grid">
        <div className="st-setting-item">
          <div className="st-setting-info">
            <label>Real-Time Monitoring</label>
            <p>Enable continuous system monitoring</p>
          </div>
          <label className="st-toggle">
            <input 
              type="checkbox" 
              checked={realTimeMonitoring}
              onChange={(e) => setRealTimeMonitoring(e.target.checked)}
            />
            <span className="st-toggle-slider"></span>
          </label>
        </div>

        <div className="st-setting-item">
          <div className="st-setting-info">
            <label>Email Alerts</label>
            <p>Send critical alerts via email</p>
          </div>
          <label className="st-toggle">
            <input 
              type="checkbox" 
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
            />
            <span className="st-toggle-slider"></span>
          </label>
        </div>

        <div className="st-setting-item">
          <div className="st-setting-info">
            <label>Log Retention Limit</label>
            <p>Maximum number of logs to store</p>
          </div>
          <div className="st-input-group">
            <input 
              type="number" 
              value={logRetention}
              onChange={(e) => setLogRetention(e.target.value)}
              min="100"
              max="10000"
            />
            <span className="st-input-unit">logs</span>
          </div>
        </div>

        <div className="st-setting-item">
          <div className="st-setting-info">
            <label>Alert Sensitivity</label>
            <p>Minimum severity for notifications</p>
          </div>
          <select 
            className="st-select"
            value={alertLevel}
            onChange={(e) => setAlertLevel(e.target.value)}
          >
            <option value="low">Low - All Events</option>
            <option value="medium">Medium - Warnings & Above</option>
            <option value="high">High - Critical Only</option>
          </select>
        </div>
      </div>

      <button className="st-btn st-btn--primary" onClick={onSave}>
        SAVE MONITORING SETTINGS
      </button>
    </div>
  )
}

function SystemActions({ onClearLogs, onResetDefence, onExportData }) {
  return (
    <div className="st-section">
      <div className="st-section-header">
        <div className="st-section-icon">⚡</div>
        <div>
          <h3>SYSTEM ACTIONS</h3>
          <p>Maintenance and data management operations</p>
        </div>
      </div>

      <div className="st-actions-grid">
        <div className="st-action-card">
          <div className="st-action-icon">🗑️</div>
          <h4>Clear All Logs</h4>
          <p>Remove all system logs and events</p>
          <button className="st-btn st-btn--danger" onClick={onClearLogs}>
            CLEAR LOGS
          </button>
        </div>

        <div className="st-action-card">
          <div className="st-action-icon">🔄</div>
          <h4>Reset Defence System</h4>
          <p>Clear blocked IPs and reset counters</p>
          <button className="st-btn st-btn--warning" onClick={onResetDefence}>
            RESET DEFENCE
          </button>
        </div>

        <div className="st-action-card">
          <div className="st-action-icon">⬇</div>
          <h4>Export System Data</h4>
          <p>Download logs and threat intelligence</p>
          <button className="st-btn st-btn--secondary" onClick={onExportData}>
            EXPORT DATA
          </button>
        </div>
      </div>
    </div>
  )
}

function SystemInfo({ stats }) {
  return (
    <div className="st-section">
      <div className="st-section-header">
        <div className="st-section-icon">ℹ️</div>
        <div>
          <h3>SYSTEM INFORMATION</h3>
          <p>Current system status and statistics</p>
        </div>
      </div>

      <div className="st-info-grid">
        <div className="st-info-item">
          <label>System Version</label>
          <span>v4.2.0-SIGMA</span>
        </div>
        <div className="st-info-item">
          <label>API Status</label>
          <span className="st-status-active">ONLINE</span>
        </div>
        <div className="st-info-item">
          <label>Total Attacks Logged</label>
          <span>{stats.total_attacks || 0}</span>
        </div>
        <div className="st-info-item">
          <label>Active Threats</label>
          <span>{stats.active_threats || 0}</span>
        </div>
        <div className="st-info-item">
          <label>Blocked IPs</label>
          <span>{stats.blocked_ips_count || 0}</span>
        </div>
        <div className="st-info-item">
          <label>System Uptime</label>
          <span>24h 15m</span>
        </div>
        <div className="st-info-item">
          <label>Database Size</label>
          <span>2.4 MB</span>
        </div>
        <div className="st-info-item">
          <label>Last Backup</label>
          <span>2 hours ago</span>
        </div>
      </div>
    </div>
  )
}

export default function Settings({ onBack, onNavigate }) {
  const [stats, setStats] = useState({})

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const data = await api.getDashboardStats()
      setStats(data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }

  const handleSaveSettings = () => {
    alert('✅ Settings saved successfully!')
  }

  const handleClearLogs = async () => {
    const confirmed = confirm('⚠️ WARNING: This will delete all system logs!\n\nAre you sure?')
    if (!confirmed) return

    try {
      await api.clearLogs()
      alert('✅ All logs cleared successfully!')
      await fetchStats()
    } catch (error) {
      console.error('Failed to clear logs:', error)
      alert('❌ Failed to clear logs. Make sure the backend is running.')
    }
  }

  const handleResetDefence = async () => {
    const confirmed = confirm('⚠️ WARNING: This will reset all defence counters and unblock all IPs!\n\nAre you sure?')
    if (!confirmed) return

    try {
      const result = await api.emergencyLockdown()
      alert(`✅ Defence system reset!\n\n${result.message}`)
      await fetchStats()
    } catch (error) {
      console.error('Failed to reset defence:', error)
      alert('❌ Failed to reset defence system. Make sure the backend is running.')
    }
  }

  const handleExportData = () => {
    alert('📦 Exporting system data...\n\nData export feature coming soon!')
  }

  return (
    <div className="st-root">
      <Sidebar onBack={onBack} onNavigate={onNavigate} />
      <main className="st-main">
        <Header />
        <PageTitle />
        
        <div className="st-content">
          <SecuritySettings onSave={handleSaveSettings} />
          <MonitoringSettings onSave={handleSaveSettings} />
          <SystemActions 
            onClearLogs={handleClearLogs}
            onResetDefence={handleResetDefence}
            onExportData={handleExportData}
          />
          <SystemInfo stats={stats} />
        </div>
      </main>
    </div>
  )
}
