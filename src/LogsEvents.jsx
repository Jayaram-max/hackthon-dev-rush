import { useState } from 'react'
import './LogsEvents.css'

const LOGS = [
  { time: '2023-10-27 14:22:01', type: 'INFO', msg: 'Network scanner initialized on VLAN-04: Scanning 254 active hosts.' },
  { time: '2023-10-27 14:22:05', type: 'SYSTEM', msg: 'Background backup task COMPLETED (Archive: BAK_f72_50c.gz)' },
  { time: '2023-10-27 14:23:12', type: 'CRITICAL', msg: 'Unauthorized access attempt detected from IP 192.168.1.104 via SSH. Protocol: BRUTEFORCE_ATTACK. RECIPIENT DETECTED.' },
  { time: '2023-10-27 14:23:45', type: 'WARNING', msg: 'Disk usage on /var/log exceeds 85%. Automated cleanup scheduled.' },
  { time: '2023-10-27 14:24:00', type: 'INFO', msg: 'Heuristic Engine updated: Database signature v1.0.88-BETA.' },
  { time: '2023-10-27 14:25:31', type: 'CRITICAL', msg: 'Ransomware signature match found: Trojan.JS.Agent.nqz in /tmp/installer.sh.js' },
  { time: '2023-10-27 14:25:05', type: 'INFO', msg: 'Process 4418 terminated by Guardian AI Defensive protocols.' },
  { time: '2023-10-27 14:29:18', type: 'INFO', msg: 'Port 22 closed temporarily for ingress isolation.' },
  { time: '2023-10-27 14:28:38', type: 'SYSTEM', msg: 'Auto-scaling group: SPIN_NODE_00 triggered by high compute demand.' },
  { time: '2023-10-27 14:27:11', type: 'INFO', msg: 'User \'sysadmin_01\' logged out from terminal session.' }
]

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

function StatsBar() {
  return (
    <div className="le-stats">
      <div className="le-stat">
        <div className="le-stat-label">TOTAL EVENTS TODAY</div>
        <div className="le-stat-value">142,892</div>
      </div>
      <div className="le-stat">
        <div className="le-stat-label">CRITICAL ALERTS</div>
        <div className="le-stat-value le-stat-value--danger">12</div>
      </div>
      <div className="le-stat">
        <div className="le-stat-label">SYSTEM UPTIME</div>
        <div className="le-stat-value">99.98%</div>
      </div>
    </div>
  )
}

function LogsPanel() {
  const [filter, setFilter] = useState('ALL SEVERITIES')
  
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
          <button className="le-export-btn">EXPORT CSV</button>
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
        {LOGS.map((log, i) => (
          <div key={i} className={`le-log-line le-log-line--${log.type.toLowerCase()}`}>
            <span className="le-log-time">[{log.time}]</span>
            <span className="le-log-type">[{log.type}]</span>
            <span className="le-log-msg">{log.msg}</span>
          </div>
        ))}
      </div>

      <div className="le-logs-footer">
        <span>LINES: 1.2M</span>
        <span>BYTES: 120M</span>
        <span>CONN: STABLE</span>
        <span className="le-footer-status">CONNECTING: STABLE</span>
      </div>
    </div>
  )
}

function EventDetails() {
  return (
    <div className="le-details">
      <div className="le-details-header">
        <span>EVENT DETAILS</span>
        <span className="le-badge le-badge--danger">THREAT ACTIVE</span>
      </div>

      <div className="le-detail-section">
        <div className="le-detail-label">EVENT ID</div>
        <div className="le-detail-value">UUID-4829-X92-ALPH</div>
      </div>

      <div className="le-detail-section">
        <div className="le-detail-label">SOURCE IP</div>
        <div className="le-detail-value">192.168.1.104</div>
      </div>

      <div className="le-detail-section">
        <div className="le-detail-label">CATEGORY</div>
        <div className="le-detail-value">BRUTEFORCE_ATTACK</div>
      </div>

      <div className="le-detail-section">
        <div className="le-detail-label">RAW PAYLOAD</div>
        <div className="le-detail-code">
          &#123; "protocol": "SSHv2", "attempts": ...
        </div>
      </div>

      <div className="le-detail-actions">
        <button className="le-btn le-btn--danger">ISOLATE HOST</button>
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
  return (
    <div className="le-root">
      <Sidebar onBack={onBack} onNavigate={onNavigate} />
      <main className="le-main">
        <Header />
        <PageTitle />
        <StatsBar />
        
        <div className="le-content">
          <div className="le-left">
            <LogsPanel />
          </div>
          
          <div className="le-right">
            <EventDetails />
            <SystemHealth />
          </div>
        </div>
      </main>
    </div>
  )
}
