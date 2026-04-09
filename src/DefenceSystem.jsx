import './DefenceSystem.css'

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

function StatsCards() {
  return (
    <div className="ds-stats-cards">
      <div className="ds-stat-card">
        <div className="ds-stat-icon">🛡</div>
        <div className="ds-stat-value">1,402</div>
        <div className="ds-stat-label">IPS BLOCKED</div>
      </div>
      <div className="ds-stat-card">
        <div className="ds-stat-icon">⚡</div>
        <div className="ds-stat-value">842/s</div>
        <div className="ds-stat-label">RATE LIMITED</div>
      </div>
      <div className="ds-stat-card">
        <div className="ds-stat-icon">🔔</div>
        <div className="ds-stat-value">12</div>
        <div className="ds-stat-label">ALERTS GENERATED</div>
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

function AutomatedActions() {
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
        {ACTIONS.map(action => (
          <div key={action.id} className={`ds-action-item ds-action-item--${action.type}`}>
            <div className="ds-action-dot"></div>
            <div className="ds-action-content">
              <div className="ds-action-header">
                <span className="ds-action-label">{action.label}</span>
                <span className="ds-action-time">{action.time}</span>
              </div>
              <p className="ds-action-desc">{action.desc}</p>
              <p className="ds-action-meta">{action.meta}</p>
            </div>
          </div>
        ))}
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

function ThreatNeutralization() {
  return (
    <div className="ds-neutralization">
      <div className="ds-neutralization-content">
        <h3>THREAT<br />NEUTRALIZATION</h3>
        <div className="ds-neutralization-value">99.8%</div>
        <button className="ds-report-btn">GENERATE REPORT</button>
      </div>
    </div>
  )
}

export default function DefenceSystem({ onBack, onNavigate }) {
  return (
    <div className="ds-root">
      <Sidebar onBack={onBack} onNavigate={onNavigate} />
      <main className="ds-main">
        <Header />
        <PageTitle />
        <StatsCards />
        
        <div className="ds-content">
          <div className="ds-left">
            <IncidentFlow />
          </div>
          
          <div className="ds-right">
            <AutomatedActions />
          </div>
        </div>

        <div className="ds-bottom">
          <EfficiencyChart />
          <ThreatNeutralization />
        </div>
      </main>
    </div>
  )
}
