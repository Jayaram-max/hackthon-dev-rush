import { useState, useEffect } from 'react'
import './LogsEvents.css'
import api from './services/api'

function Sidebar({ onBack, onNavigate }) {
  return (
    <aside className="le-sidebar">
      <div className="le-logo" onClick={onBack} style={{ cursor: 'pointer' }}>
        <div className="le-logo-icon">🤖</div>
        <div>
          <h1>CYBER GUARDIAN<br />AI</h1>
          <p>MISSION CONTROL</p>
        </div>
      </div>
      
      <nav className="le-nav">
        <a href="#" className="le-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('dashboard'); }}>
          <span className="le-icon">⊞</span>
          <span>DASHBOARD</span>
        </a>
        <a href="#" className="le-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('attack'); }}>
          <span className="le-icon">⚔</span>
          <span>ATTACK SIMULATOR</span>
        </a>
        <a href="#" className="le-nav-item le-nav-item--active">
          <span className="le-icon">📊</span>
          <span>LOGS & EVENTS</span>
        </a>
        <a href="#" className="le-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('threat'); }}>
          <span className="le-icon">◎</span>
          <span>THREAT DETECTION</span>
        </a>
        <a href="#" className="le-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('defence'); }}>
          <span className="le-icon">🛡</span>
          <span>DEFENCE SYSTEM</span>
        </a>
        <a href="#" className="le-nav-item">
          <span className="le-icon">⚙</span>
          <span>SETTINGS</span>
        </a>
      </nav>

      <button className="le-scan-btn">INITIATE SCAN</button>
    </aside>
  )
}

function Header() {
  return (
    <header className="le-header">
      <div className="le-search">
        <span className="le-search-icon">🔍</span>
        <input type="text" placeholder="GLOBAL SYSTEM SEARCH..." />
      </div>
      
      <div className="le-header-actions">
        <button className="le-icon-btn">🔔</button>
        <div className="le-alpha-status">
          <span>ALPHA UNIT-7</span>
          <span className="le-status-secure">SECURE</span>
        </div>
        <button className="le-icon-btn">⚙</button>
        <button className="le-pulse-btn">SYSTEM PULSE</button>
      </div>
    </header>
  )
}

function PageTitle() {
  return (
    <div className="le-title">
      <h2>LOGS & <span className="le-green">EVENTS</span></h2>
      <p>REAL-TIME THREAT MONITORING AND SYSTEM TELEMETRY LOGS</p>
    </div>
  )
}

function StatsBar({ stats }) {
  return (
    <div className="le-stats">
      <div className="le-stat">
        <div className="le-stat-label">TOTAL EVENTS TODAY</div>
        <div className="le-stat-value">{stats.total_attacks || 0}</div>
      </div>
      <div className="le-stat">
        <div className="le-stat-label">CRITICAL ALERTS</div>
        <div className="le-stat-value le-stat-value--danger">{stats.active_threats || 0}</div>
      </div>
      <div className="le-stat">
        <div className="le-stat-label">BLOCKED IPs</div>
        <div className="le-stat-value">{stats.blocked_ips_count || 0}</div>
      </div>
    </div>
  )
}

function LogsPanel({ logs, onClearLogs, onSelectLog, selectedLog }) {
  const [filter, setFilter] = useState('ALL SEVERITIES')
  
  const filteredLogs = logs.filter(log => {
    if (filter === 'ALL SEVERITIES') return true
    if (filter === 'CRITICAL') return log.severity === 'critical'
    if (filter === 'WARNING') return log.severity === 'warning' || log.severity === 'high'
    if (filter === 'INFO') return log.severity === 'info'
    return true
  })
  
  return (
    <div className="le-logs">
      <div className="le-logs-toolbar">
        <div className="le-toolbar-left">
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="le-select">
            <option>ALL SEVERITIES</option>
            <option>CRITICAL</option>
            <option>WARNING</option>
            <option>INFO</option>
          </select>
          <select className="le-select">
            <option>LAST 24 HOURS</option>
            <option>LAST 7 DAYS</option>
            <option>LAST 30 DAYS</option>
          </select>
          <button className="le-filter-btn">⚙ SOURCE IP...</button>
        </div>
        <div className="le-toolbar-right">
          <button className="le-download-btn">⬇</button>
          <button className="le-export-btn" onClick={onClearLogs}>CLEAR LOGS</button>
        </div>
      </div>

      <div className="le-logs-header">
        <div className="le-logs-status">
          <span className="le-status-dot le-status-dot--red"></span>
          <span className="le-status-dot le-status-dot--yellow"></span>
          <span className="le-status-dot le-status-dot--green"></span>
          <span className="le-logs-title">SYS_LOG_DAEMON_V4.2.8</span>
        </div>
        <div className="le-logs-actions">
          <button className="le-log-action">🔍 FIND EVENT...</button>
          <span className="le-live-badge">● LIVE-FEED</span>
        </div>
      </div>

      <div className="le-logs-content">
        {filteredLogs.length === 0 ? (
          <div className="le-log-line le-log-line--info">
            <span className="le-log-time">[--:--:--]</span>
            <span className="le-log-type">[INFO]</span>
            <span className="le-log-msg">No logs available. Waiting for events...</span>
          </div>
        ) : (
          filteredLogs.slice().reverse().map((log, i) => {
            const typeLabel = log.severity === 'critical' ? 'CRITICAL' :
                            log.severity === 'high' ? 'WARNING' :
                            log.severity === 'warning' ? 'WARNING' : 'INFO'
            
            const isSelected = selectedLog && selectedLog.timestamp === log.timestamp
            
            return (
              <div 
                key={i} 
                className={`le-log-line le-log-line--${typeLabel.toLowerCase()} ${isSelected ? 'le-log-line--selected' : ''}`}
                onClick={() => onSelectLog(log)}
                style={{ cursor: 'pointer' }}
              >
                <span className="le-log-time">[{log.timestamp}]</span>
                <span className="le-log-type">[{typeLabel}]</span>
                <span className="le-log-msg">{log.message}</span>
              </div>
            )
          })
        )}
      </div>

      <div className="le-logs-footer">
        <span>LINES: {logs.length}</span>
        <span>BYTES: {Math.round(logs.length * 0.12)}K</span>
        <span>CONN: STABLE</span>
        <span className="le-footer-status">CONNECTING: STABLE</span>
      </div>
    </div>
  )
}

function EventDetails({ selectedLog, onIsolateHost }) {
  if (!selectedLog) {
    return (
      <div className="le-details">
        <div className="le-details-header">
          <span>EVENT DETAILS</span>
          <span className="le-badge le-badge--info">NO EVENT SELECTED</span>
        </div>
        <div className="le-detail-section">
          <div className="le-detail-label">SELECT A LOG</div>
          <div className="le-detail-value">Click on a log entry to view details</div>
        </div>
      </div>
    )
  }

  return (
    <div className="le-details">
      <div className="le-details-header">
        <span>EVENT DETAILS</span>
        <span className={`le-badge le-badge--${selectedLog.severity === 'critical' ? 'danger' : 'info'}`}>
          {selectedLog.severity?.toUpperCase() || 'INFO'}
        </span>
      </div>

      <div className="le-detail-section">
        <div className="le-detail-label">EVENT ID</div>
        <div className="le-detail-value">{selectedLog.timestamp || 'N/A'}</div>
      </div>

      <div className="le-detail-section">
        <div className="le-detail-label">SOURCE IP</div>
        <div className="le-detail-value">{selectedLog.ip_address || 'Unknown'}</div>
      </div>

      <div className="le-detail-section">
        <div className="le-detail-label">CATEGORY</div>
        <div className="le-detail-value">{selectedLog.attack_type?.toUpperCase() || 'SYSTEM'}</div>
      </div>

      <div className="le-detail-section">
        <div className="le-detail-label">RAW PAYLOAD</div>
        <div className="le-detail-code">
          {selectedLog.message || 'No payload data'}
        </div>
      </div>

      <div className="le-detail-actions">
        <button 
          className="le-btn le-btn--danger"
          onClick={() => onIsolateHost(selectedLog.ip_address)}
          disabled={!selectedLog.ip_address || selectedLog.ip_address === 'system'}
        >
          ISOLATE HOST
        </button>
        <button className="le-btn le-btn--secondary">DISMISS</button>
      </div>
    </div>
  )
}

function SystemHealth() {
  return (
    <div className="le-health">
      <div className="le-health-header">SYSTEM HEALTH</div>
      
      <div className="le-health-item">
        <div className="le-health-label">LOG RETENTION</div>
        <div className="le-health-bar">
          <div className="le-health-fill le-health-fill--green" style={{ width: '82%' }}></div>
        </div>
        <div className="le-health-value">82%</div>
      </div>

      <div className="le-health-item">
        <div className="le-health-label">THREAT SEVERITY</div>
        <div className="le-health-bar">
          <div className="le-health-fill le-health-fill--red" style={{ width: '95%' }}></div>
        </div>
        <div className="le-health-value le-health-value--danger">ELEVATED</div>
      </div>

      <div className="le-health-status">
        <span className="le-status-dot le-status-dot--green"></span>
        <span>GUARDIAN AI CORE</span>
        <span className="le-status-active">ACTIVE</span>
      </div>

      <button className="le-add-btn">+</button>
    </div>
  )
}

export default function LogsEvents({ onBack, onNavigate }) {
  const [logs, setLogs] = useState([])
  const [stats, setStats] = useState({})
  const [selectedLog, setSelectedLog] = useState(null)

  useEffect(() => {
    fetchData()
    
    // Auto-refresh every 2 seconds for real-time logs
    const interval = setInterval(fetchData, 2000)
    return () => clearInterval(interval)
  }, [])

  const fetchData = async () => {
    try {
      const [logsData, statsData] = await Promise.all([
        api.getLogs(),
        api.getDashboardStats()
      ])
      
      setLogs(logsData.logs || [])
      setStats(statsData)
    } catch (error) {
      console.error('Failed to fetch logs data:', error)
    }
  }

  const handleClearLogs = async () => {
    if (confirm('Are you sure you want to clear all logs?')) {
      try {
        await api.clearLogs()
        await fetchData()
        setSelectedLog(null)
        alert('✅ Logs cleared successfully!')
      } catch (error) {
        console.error('Failed to clear logs:', error)
        alert('❌ Failed to clear logs')
      }
    }
  }

  const handleSelectLog = (log) => {
    setSelectedLog(log)
  }

  const handleIsolateHost = async (ipAddress) => {
    if (!ipAddress || ipAddress === 'system') {
      alert('❌ Cannot isolate system IP')
      return
    }

    if (confirm(`Are you sure you want to isolate host ${ipAddress}?`)) {
      try {
        await api.blockIP(ipAddress, 'Isolated from logs panel')
        await fetchData()
        alert(`✅ Host ${ipAddress} has been isolated successfully!`)
      } catch (error) {
        console.error('Failed to isolate host:', error)
        alert('❌ Failed to isolate host')
      }
    }
  }

  return (
    <div className="le-root">
      <Sidebar onBack={onBack} onNavigate={onNavigate} />
      <main className="le-main">
        <Header />
        <PageTitle />
        <StatsBar stats={stats} />
        
        <div className="le-content">
          <div className="le-left">
            <LogsPanel 
              logs={logs} 
              onClearLogs={handleClearLogs}
              onSelectLog={handleSelectLog}
              selectedLog={selectedLog}
            />
          </div>
          
          <div className="le-right">
            <EventDetails 
              selectedLog={selectedLog}
              onIsolateHost={handleIsolateHost}
            />
            <SystemHealth />
          </div>
        </div>
      </main>
    </div>
  )
}
