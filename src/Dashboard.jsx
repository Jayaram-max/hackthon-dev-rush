import { useState, useEffect } from 'react'
import './Dashboard.css'
import api from './services/api'

const NAV_ITEMS = [
  { label: 'Dashboard', icon: '⊞', active: true },
  { label: 'Attack Simulator', icon: '⚡' },
  { label: 'Logs', icon: '📋' },
  { label: 'Threat Detection', icon: '🔍' },
  { label: 'Defence System', icon: '🛡' },
  { label: 'Settings', icon: '⚙' },
]

const STATS = [
  { icon: '◎', label: 'Total Attacks', value: '1.2M', badge: '+12%', badgeType: 'green' },
  { icon: '⊘', label: 'Active Threats', value: '42', badge: 'CRITICAL', badgeType: 'red' },
  { icon: '▣', label: 'Blocked IPs', value: '8,421', badge: 'AUTO-MODE', badgeType: 'cyan' },
  { icon: '❖', label: 'System Health', value: '99.8%', badge: '', badgeType: '' },
]

const THREATS = [
  { name: 'SQL INJECTION', pct: 42 },
  { name: 'DDOS CLUSTER', pct: 28 },
  { name: 'BRUTE FORCE', pct: 18 },
  { name: 'XSS SCRIPTING', pct: 12 },
]

const BAR_DATA = [
  { h: 30, label: '06:00', dim: true },
  { h: 45, dim: true },
  { h: 25, dim: true },
  { h: 55, label: '10:00', dim: true },
  { h: 35, dim: true },
  { h: 40, dim: true },
  { h: 70, label: '14:00' },
  { h: 50 },
  { h: 85 },
  { h: 65, label: '18:00' },
  { h: 90 },
  { h: 55 },
  { h: 75, label: '22:00' },
  { h: 60 },
  { h: 40, label: 'NOW' },
]

const LOG_ENTRIES = [
  { time: '10:01:42', type: 'INIT', typeClass: 'init', msg: 'System core initialized. Security layers active.' },
  { time: '10:01:45', type: 'SCAN', typeClass: 'scan', msg: 'Perimeter scanning complete. 12,402 nodes verified.' },
  { time: '10:02:11', type: 'ALERT', typeClass: 'alert', msg: 'Failed login attempt detected from IP 192.168.1.105.', highlight: false },
  { time: '10:02:12', type: 'ACTION', typeClass: 'action', msg: 'IP 192.168.1.105 quarantined for 3600s.' },
  { time: '10:02:45', type: 'NEURAL', typeClass: 'neural', msg: 'Pattern matching identified possible DDoS vector - Signature: Alpha-9.' },
  { time: '10:03:01', type: 'INFO', typeClass: 'info', msg: 'Automated patch deployment started for node cluster_C4.' },
  { time: '10:03:18', type: 'SCAN', typeClass: 'scan', msg: 'Threat levels stabilized at 0.04% threshold.' },
  { time: '10:04:02', type: 'CRITICAL', typeClass: 'critical', msg: 'SQL injection attempt blocked on database_prod.01.', highlight: true },
  { time: '10:04:03', type: 'RESPONSE', typeClass: 'response', msg: 'WAF rules updated. Dynamic shielding enabled.' },
]

function Sidebar({ onBack, onNavigate }) {
  return (
    <aside className="db-sidebar">
      <div className="db-sidebar-brand">
        <button onClick={onBack} className="db-back-btn" title="Back to Landing">
          ← CYBER GUARDIAN
        </button>
        <p>Mission Control</p>
      </div>

      <nav className="db-sidebar-nav">
        {NAV_ITEMS.map(item => (
          <a
            key={item.label}
            href="#"
            onClick={item.label === 'Threat Detection' ? (e) => { e.preventDefault(); onNavigate('threat') } : item.label === 'Attack Simulator' ? (e) => { e.preventDefault(); onNavigate('attack') } : undefined}
            className={`db-nav-item ${item.active ? 'db-nav-item--active' : ''}`}
          >
            <span className="db-nav-icon">{item.icon}</span>
            {item.label.toUpperCase()}
          </a>
        ))}
      </nav>

      <div className="db-sidebar-user">
        <div className="db-user-avatar">👤</div>
        <div className="db-user-info">
          <p>ANALYST_01</p>
          <p><span className="db-status-dot" /> SYSTEM ACTIVE</p>
        </div>
      </div>
    </aside>
  )
}

function TopBar() {
  return (
    <header className="db-topbar">
      <div className="db-search">
        <span className="db-search-icon">🔍</span>
        <input type="text" placeholder="Search Neural Logs..." />
      </div>
      <div className="db-topbar-actions">
        <div className="db-topbar-icon">🔔</div>
        <div className="db-topbar-icon">⚙</div>
        <button className="db-btn-secure">SYSTEM SECURE</button>
      </div>
    </header>
  )
}

function HeroCard({ onNavigate }) {
  const waveHeights = [20, 35, 15, 45, 25, 55, 30, 65, 40, 80, 50, 70, 35, 55, 25, 45, 60, 30, 75, 40]

  return (
    <div className="db-hero-card">
      <div className="db-hero-content">
        <div className="db-badge">
          <span className="db-badge-dot" />
          LIVE PROTOCOL V4.0
        </div>
        <h1>
          Real-Time Cyber<br />
          <span>Defence System</span>
        </h1>
        <p className="db-hero-desc">
          Orchestrate neural threat response across distributed networks. Autonomous AI agent is currently monitoring 14,202 nodes.
        </p>
        <div className="db-hero-actions">
          <button onClick={() => onNavigate('attack')} className="db-btn-primary">START SIMULATION</button>
          <button className="db-btn-secondary">VIEW NODES</button>
        </div>
      </div>
      <div className="db-hero-visual">
        <div className="db-waveform">
          {waveHeights.map((h, i) => (
            <div key={i} className="db-wave-bar" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  )
}

function StatsGrid({ stats }) {
  const statsData = [
    { icon: '◎', label: 'Total Attacks', value: stats.total_attacks || 0, badge: stats.auto_attack_enabled ? 'AUTO' : '', badgeType: 'green' },
    { icon: '⊘', label: 'Active Threats', value: stats.active_threats || 0, badge: stats.risk_level === 'critical' ? 'CRITICAL' : stats.risk_level?.toUpperCase() || '', badgeType: stats.risk_level === 'critical' ? 'red' : 'cyan' },
    { icon: '▣', label: 'Blocked IPs', value: stats.blocked_ips_count || 0, badge: stats.system_status?.toUpperCase() || '', badgeType: 'cyan' },
    { icon: '❖', label: 'Risk Score', value: stats.risk_score || 0, badge: '', badgeType: '' },
  ]

  return (
    <div className="db-stats-grid">
      {statsData.map((s, i) => (
        <div key={i} className="db-stat-card">
          <div className="db-stat-header">
            <div className="db-stat-icon">{s.icon}</div>
            {s.badge && (
              <span className={`db-stat-badge db-stat-badge--${s.badgeType}`}>
                {s.badge}
              </span>
            )}
          </div>
          <div className="db-stat-label">{s.label}</div>
          <div className="db-stat-value">{s.value}</div>
        </div>
      ))}
    </div>
  )
}

function AttackFrequencyChart() {
  return (
    <div className="db-chart-panel">
      <div className="db-chart-header">
        <div className="db-chart-title">
          <h3>Attack Frequency</h3>
          <p>LIVE GLOBAL TELEMETRY</p>
        </div>
        <div className="db-chart-tabs">
          <button className="db-chart-tab db-chart-tab--active">REAL-TIME</button>
          <button className="db-chart-tab">24H HISTORY</button>
        </div>
      </div>
      <div className="db-bar-chart">
        {BAR_DATA.map((bar, i) => (
          <div key={i} className="db-bar-group">
            <div
              className={`db-bar ${bar.dim ? 'db-bar--dim' : ''}`}
              style={{ height: `${bar.h}%` }}
            />
            {bar.label && <span className="db-bar-label">{bar.label}</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

function ThreatVectors() {
  return (
    <div className="db-chart-panel">
      <div className="db-chart-header">
        <div className="db-chart-title">
          <h3>Threat Vectors</h3>
          <p>CLASSIFICATION</p>
        </div>
      </div>
      <div className="db-threat-list">
        {THREATS.map((t, i) => (
          <div key={i} className="db-threat-item">
            <div className="db-threat-label">
              <span>{t.name}</span>
              <span>{t.pct}%</span>
            </div>
            <div className="db-threat-bar">
              <div className="db-threat-bar-fill" style={{ width: `${t.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="db-neural-score">
        <span>NEURAL SCORE: 98</span>
        <span>⇗</span>
      </div>
    </div>
  )
}

function TerminalLogs({ logs }) {
  return (
    <div className="db-terminal">
      <div className="db-terminal-header">
        <div className="db-terminal-dots">
          <span className="db-dot db-dot--red" />
          <span className="db-dot db-dot--yellow" />
          <span className="db-dot db-dot--green" />
          <span className="db-terminal-title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
            SYSTEM_LIVE_LOGS_V1.2
          </span>
        </div>
        <span className="db-terminal-status">ACTIVE STREAMS</span>
      </div>
      <div className="db-terminal-body">
        {logs.length === 0 ? (
          <div className="db-log-line">
            <span className="db-log-time">[--:--:--]</span>
            <span className="db-log-type db-log-type--info">INFO:</span>
            <span className="db-log-msg">Waiting for system events...</span>
          </div>
        ) : (
          logs.slice(-10).map((log, i) => {
            const typeClass = log.severity === 'critical' ? 'critical' : 
                            log.severity === 'high' ? 'alert' :
                            log.severity === 'warning' ? 'action' : 'info'
            const typeLabel = log.attack_type?.toUpperCase() || 'INFO'
            
            return (
              <div key={i} className={`db-log-line ${log.severity === 'critical' ? 'db-log-line--highlight' : ''}`}>
                <span className="db-log-time">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                <span className={`db-log-type db-log-type--${typeClass}`}>{typeLabel}:</span>
                <span className="db-log-msg">{log.message}</span>
              </div>
            )
          })
        )}
        <div className="db-log-line">
          <span className="db-log-time">[{new Date().toLocaleTimeString()}]</span>
          <span className="db-log-msg">Monitoring system...<span className="db-log-cursor">█</span></span>
        </div>
      </div>
    </div>
  )
}

export default function Dashboard({ onBack, onNavigate }) {
  const [stats, setStats] = useState({})
  const [logs, setLogs] = useState([])

  useEffect(() => {
    fetchData()
    
    // Auto-refresh every 3 seconds
    const interval = setInterval(fetchData, 3000)
    return () => clearInterval(interval)
  }, [])

  const fetchData = async () => {
    try {
      const [statsData, logsData] = await Promise.all([
        api.getDashboardStats(),
        api.getRecentLogs(20)
      ])
      
      setStats(statsData)
      setLogs(logsData.logs || [])
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    }
  }

  return (
    <div className="db-root">
      <Sidebar onBack={onBack} onNavigate={onNavigate} />
      <main className="db-main">
        <TopBar />
        <div className="db-content">
          <HeroCard onNavigate={onNavigate} />
          <StatsGrid stats={stats} />
          <div className="db-charts-row">
            <AttackFrequencyChart />
            <ThreatVectors />
          </div>
          <TerminalLogs logs={logs} />
        </div>
      </main>
    </div>
  )
}
