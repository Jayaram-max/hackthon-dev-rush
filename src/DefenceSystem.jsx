import { useState, useEffect } from 'react'
import './DefenceSystem.css'
import api from './services/api'

const INCIDENTS = [
  {
    id: 1,
    phase: 'PHASE 01: INITIAL ATTACK',
    time: '14:22:04',
    type: 'critical',
    title: 'DDoS Surcharge Detected',
    desc: 'Unusual volumetric traffic from 112.250.x.x originating from Eastern Europe clusters.'
  },
  {
    id: 2,
    phase: 'PHASE 02: AI DETECTION',
    time: '14:22:06',
    type: 'info',
    title: 'Pattern Match Identified',
    desc: 'Anomaly detection engine flagged traffic as "Mirai-Variant-B". 99.4% confidence score.'
  },
  {
    id: 3,
    phase: 'PHASE 03: AUTONOMOUS RESPONSE',
    time: '14:27:06',
    type: 'success',
    title: 'Traffic Scrubbing Active',
    desc: 'Edge nodes instructed to drop packets from source CIDR block. System load normalizing.'
  }
]

const ACTIONS = [
  {
    id: 1,
    type: 'success',
    label: 'PROTOCOL_ENGAGED',
    time: '2.4s ago',
    desc: 'AI quarantined malicious process \'cmd_inject_v4\' on Node 14.',
    meta: 'VECTOR: SQL_INJECTION_BLIND'
  },
  {
    id: 2,
    type: 'info',
    label: 'THREAT_DOWNGRADED',
    time: '12s ago',
    desc: 'Port 443 scanning detected from unknown origin; low-risk mitigation applied.',
    meta: 'SOURCE: 188.122.14.39'
  },
  {
    id: 3,
    type: 'success',
    label: 'ENCRYPTION_REINFORCED',
    time: '1m ago',
    desc: 'Rotating session keys for all active administrative users due to policy.',
    meta: 'TARGET: AUTH_MICROSERVICE_01'
  }
]

function Sidebar({ onBack, onNavigate }) {
  return (
    <aside className="ds-sidebar">
      <div className="ds-logo" onClick={onBack} style={{ cursor: 'pointer' }}>
        <h1>CYBER GUARDIAN</h1>
        <p>MISSION CONTROL</p>
      </div>
      
      <nav className="ds-nav">
        <a href="#" className="ds-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('dashboard'); }}>
          <span className="ds-icon">⊞</span>
          <span>DASHBOARD</span>
        </a>
        <a href="#" className="ds-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('attack'); }}>
          <span className="ds-icon">⚔</span>
          <span>ATTACK SIMULATOR</span>
        </a>
        <a href="#" className="ds-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('logs'); }}>
          <span className="ds-icon">📊</span>
          <span>LOGS</span>
        </a>
        <a href="#" className="ds-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('threat'); }}>
          <span className="ds-icon">◎</span>
          <span>THREAT DETECTION</span>
        </a>
        <a href="#" className="ds-nav-item ds-nav-item--active">
          <span className="ds-icon">🛡</span>
          <span>DEFENCE SYSTEM</span>
        </a>
        <a href="#" className="ds-nav-item">
          <span className="ds-icon">⚙</span>
          <span>SETTINGS</span>
        </a>
      </nav>

      <div className="ds-operator">
        <div className="ds-operator-avatar">👤</div>
        <div>
          <div className="ds-operator-name">ANALYST_01</div>
          <div className="ds-operator-role">LEVEL 4 ACCESS</div>
        </div>
      </div>
    </aside>
  )
}

function Header() {
  return (
    <header className="ds-header">
      <div className="ds-search">
        <span className="ds-search-icon">🔍</span>
        <input type="text" placeholder="SEARCH DEFENCE PROTOCOLS..." />
      </div>
      
      <div className="ds-header-actions">
        <button className="ds-icon-btn">🔔</button>
        <button className="ds-icon-btn">⚙</button>
        <button className="ds-status-btn">
          <span className="ds-status-dot"></span>
          SYSTEM SECURE
        </button>
      </div>
    </header>
  )
}

function PageTitle() {
  return (
    <div className="ds-title">
      <h2>DEFENCE <span className="ds-green">PROTOCOLS</span></h2>
      <p>Autonomous counter-measure engagement. Monitor real-time mitigation flows and historical AI-driven security responses.</p>
    </div>
  )
}

function StatsCards({ stats }) {
  return (
    <div className="ds-stats-cards">
      <div className="ds-stat-card">
        <div className="ds-stat-icon">🛡</div>
        <div className="ds-stat-value">{stats.currently_blocked || 0}</div>
        <div className="ds-stat-label">IPS BLOCKED</div>
      </div>
      <div className="ds-stat-card">
        <div className="ds-stat-icon">⚡</div>
        <div className="ds-stat-value">{stats.total_blocked || 0}</div>
        <div className="ds-stat-label">TOTAL BLOCKED</div>
      </div>
      <div className="ds-stat-card">
        <div className="ds-stat-icon">🔔</div>
        <div className="ds-stat-value">{stats.active_threats || 0}</div>
        <div className="ds-stat-label">ACTIVE THREATS</div>
      </div>
    </div>
  )
}

function IncidentFlow() {
  return (
    <div className="ds-incident-flow">
      <div className="ds-flow-header">
        <span className="ds-section-label">ACTIVE INCIDENT FLOW</span>
        <span className="ds-badge ds-badge--realtime">REAL-TIME</span>
      </div>
      
      <div className="ds-timeline">
        {INCIDENTS.map((incident, index) => (
          <div key={incident.id} className={`ds-timeline-item ds-timeline-item--${incident.type}`}>
            <div className="ds-timeline-marker"></div>
            <div className="ds-timeline-line"></div>
            <div className="ds-timeline-content">
              <div className="ds-timeline-phase">{incident.phase}</div>
              <div className="ds-timeline-time">{incident.time}</div>
              <h3>{incident.title}</h3>
              <p>{incident.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function AutomatedActions({ actions }) {
  return (
    <div className="ds-actions">
      <div className="ds-actions-header">
        <span className="ds-section-label">AUTOMATED ACTIONS LOG</span>
        <div className="ds-actions-controls">
          <button className="ds-control-btn">▼</button>
          <button className="ds-control-btn">⬇</button>
        </div>
      </div>
      
      <div className="ds-actions-list">
        {actions.length === 0 ? (
          <div style={{ padding: '20px', textAlign: 'center', color: '#888' }}>
            No defence actions yet. System monitoring...
          </div>
        ) : (
          actions.slice(-10).map((action, index) => (
            <div key={index} className={`ds-action-item ds-action-item--${action.severity === 'critical' ? 'critical' : 'success'}`}>
              <div className="ds-action-dot"></div>
              <div className="ds-action-content">
                <div className="ds-action-header">
                  <span className="ds-action-label">{action.attack_type?.toUpperCase() || 'DEFENCE'}</span>
                  <span className="ds-action-time">{new Date(action.timestamp).toLocaleTimeString()}</span>
                </div>
                <p className="ds-action-desc">{action.message}</p>
                <p className="ds-action-meta">IP: {action.ip_address}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

function EfficiencyChart() {
  return (
    <div className="ds-efficiency">
      <div className="ds-section-label">DEFENCE EFFICIENCY RATING</div>
      
      <div className="ds-chart">
        <div className="ds-bar" style={{ height: '60%' }}></div>
        <div className="ds-bar" style={{ height: '75%' }}></div>
        <div className="ds-bar" style={{ height: '90%' }}></div>
        <div className="ds-bar ds-bar--highlight" style={{ height: '100%' }}></div>
        <div className="ds-bar" style={{ height: '85%' }}></div>
        <div className="ds-bar" style={{ height: '70%' }}></div>
      </div>

      <div className="ds-map">
        <div className="ds-map-overlay"></div>
      </div>
    </div>
  )
}

function ThreatNeutralization({ stats, onEmergencyLockdown }) {
  return (
    <div className="ds-neutralization">
      <div className="ds-neutralization-content">
        <h3>THREAT<br />NEUTRALIZATION</h3>
        <div className="ds-neutralization-value">{stats.success_rate || 99.8}%</div>
        <button className="ds-report-btn" onClick={onEmergencyLockdown}>
          EMERGENCY LOCKDOWN
        </button>
      </div>
    </div>
  )
}

export default function DefenceSystem({ onBack, onNavigate }) {
  const [stats, setStats] = useState({})
  const [actions, setActions] = useState([])

  useEffect(() => {
    fetchData()
    
    // Auto-refresh every 3 seconds
    const interval = setInterval(fetchData, 3000)
    return () => clearInterval(interval)
  }, [])

  const fetchData = async () => {
    try {
      const [statsData, actionsData] = await Promise.all([
        api.getDefenceStatistics(),
        api.getRecentLogs(20)
      ])
      
      setStats(statsData)
      setActions(actionsData.logs || [])
    } catch (error) {
      console.error('Failed to fetch defence data:', error)
    }
  }

  const handleEmergencyLockdown = async () => {
    const confirmed = confirm('⚠️ WARNING: This will block ALL attacking IPs immediately!\n\nAre you sure you want to activate EMERGENCY LOCKDOWN?')
    
    if (!confirmed) return

    try {
      const result = await api.emergencyLockdown()
      alert(`🚨 EMERGENCY LOCKDOWN ACTIVATED!\n\n${result.message}\n\nNewly Blocked: ${result.newly_blocked_count}\nTotal Blocked: ${result.total_blocked}`)
      await fetchData()
    } catch (error) {
      console.error('Emergency lockdown failed:', error)
      alert('❌ Emergency lockdown failed. Make sure the backend is running.')
    }
  }

  return (
    <div className="ds-root">
      <Sidebar onBack={onBack} onNavigate={onNavigate} />
      <main className="ds-main">
        <Header />
        <PageTitle />
        <StatsCards stats={stats} />
        
        <div className="ds-content">
          <div className="ds-left">
            <IncidentFlow />
          </div>
          
          <div className="ds-right">
            <AutomatedActions actions={actions} />
          </div>
        </div>

        <div className="ds-bottom">
          <EfficiencyChart />
          <ThreatNeutralization stats={stats} onEmergencyLockdown={handleEmergencyLockdown} />
        </div>
      </main>
    </div>
  )
}
