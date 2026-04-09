import './AttackSimulator.css'

function Sidebar({ onBack, onNavigate }) {
  return (
    <aside className="as-sidebar">
      <div className="as-logo" onClick={onBack} style={{ cursor: 'pointer' }}>
        <h1>CYBER GUARDIAN</h1>
        <p>MISSION CONTROL</p>
      </div>
      
      <nav className="as-nav">
        <a href="#" className="as-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('dashboard'); }}>
          <span className="as-icon">⊞</span>
          <span>DASHBOARD</span>
        </a>
        <a href="#" className="as-nav-item as-nav-item--active">
          <span className="as-icon">⚔</span>
          <span>ATTACK SIMULATOR</span>
        </a>
        <a href="#" className="as-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('logs'); }}>
          <span className="as-icon">📊</span>
          <span>LOGS</span>
        </a>
        <a href="#" className="as-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('threat'); }}>
          <span className="as-icon">◎</span>
          <span>THREAT DETECTION</span>
        </a>
        <a href="#" className="as-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('defence'); }}>
          <span className="as-icon">🛡</span>
          <span>DEFENCE SYSTEM</span>
        </a>
        <a href="#" className="as-nav-item">
          <span className="as-icon">⚙</span>
          <span>SETTINGS</span>
        </a>
      </nav>

      <div className="as-operator">
        <div className="as-operator-avatar">👤</div>
        <div>
          <div className="as-operator-name">OPERATOR_01</div>
          <div className="as-operator-role">LVL 4 CLEARANCE</div>
        </div>
      </div>
    </aside>
  )
}

function Header() {
  return (
    <header className="as-header">
      <div className="as-search">
        <span className="as-search-icon">🔍</span>
        <input type="text" placeholder="QUERY SYSTEM..." />
      </div>
      
      <div className="as-header-actions">
        <button className="as-icon-btn">🔔</button>
        <button className="as-icon-btn">⚙</button>
        <button className="as-status-btn">
          <span className="as-status-dot"></span>
          SYSTEM SECURE
        </button>
      </div>
    </header>
  )
}

function PageTitle() {
  return (
    <div className="as-title">
      <h2>ATTACK SIMULATION CONTROL</h2>
      <p>LIVE SANDBOX ENVIRONMENT // VECTOR AUTHORIZATION REQUIRED</p>
    </div>
  )
}

function Configuration() {
  return (
    <div className="as-config">
      <div className="as-section-header">
        <span className="as-status-dot as-status-dot--green"></span>
        CONFIGURATION
      </div>
      
      <div className="as-form-group">
        <label>VECTOR TYPE</label>
        <select className="as-select">
          <option>SQL Injection (Blind)</option>
          <option>XSS Attack</option>
          <option>DDoS Simulation</option>
          <option>Ransomware Pattern</option>
        </select>
      </div>

      <div className="as-form-group">
        <label>TARGET NODE</label>
        <div className="as-input-group">
          <input type="text" value="192.168.1.105" readOnly />
          <button className="as-input-btn">⊡</button>
        </div>
      </div>

      <button className="as-btn as-btn--danger">
        ⚡ RUN ATTACK
      </button>
      
      <button className="as-btn as-btn--secondary">
        🔄 AUTO MODE
      </button>
    </div>
  )
}

function ExecutionLog() {
  const logs = [
    { time: '14:02:11', type: 'info', msg: 'Initializing simulation kernel...' },
    { time: '14:02:12', type: 'info', msg: 'Scanning subnet 192.168.x.x for vulnerabilities.' },
    { time: '14:02:13', type: 'error', msg: 'Target identified: DB-SERVER-PROD-03' },
    { time: '14:02:18', type: 'info', msg: 'Awaiting manual vector confirmation.' }
  ]

  return (
    <div className="as-log">
      <div className="as-section-header">EXECUTION LOG</div>
      <div className="as-log-content">
        {logs.map((log, i) => (
          <div key={i} className={`as-log-line as-log-line--${log.type}`}>
            <span className="as-log-time">[{log.time}]</span>
            <span className="as-log-msg">{log.msg}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ThreatVector() {
  return (
    <div className="as-vector">
      <div className="as-vector-header">
        <span>THREAT VECTOR OVERLAY</span>
        <span className="as-badge as-badge--danger">UNAUTHORIZED ACTIVE</span>
      </div>
      
      <div className="as-vector-canvas">
        <div className="as-node as-node--red as-node--tl"></div>
        <div className="as-node as-node--green as-node--tr"></div>
        <div className="as-node as-node--red as-node--bl"></div>
        <div className="as-node as-node--green as-node--br"></div>
        
        <div className="as-target">
          <div className="as-target-icon">💀</div>
          <div className="as-target-label">TARGET LOCKED</div>
        </div>

        <svg className="as-vector-lines" viewBox="0 0 600 400">
          <path d="M 100 100 Q 300 200 300 200" stroke="#ff3b3b" strokeWidth="2" fill="none" strokeDasharray="5,5" />
          <path d="M 500 100 Q 300 200 300 200" stroke="#39ff14" strokeWidth="2" fill="none" strokeDasharray="5,5" />
        </svg>
      </div>

      <div className="as-vector-footer">
        <div className="as-progress">
          <div className="as-progress-label">SYSTEM LOAD</div>
          <div className="as-progress-bar">
            <div className="as-progress-fill" style={{ width: '78%' }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SimulationMetrics() {
  return (
    <div className="as-metrics">
      <div className="as-section-header">SIMULATION METRICS</div>
      
      <div className="as-metric-item">
        <div className="as-metric-label">PACKET DENSITY</div>
        <div className="as-metric-value">98%</div>
        <div className="as-metric-bar as-metric-bar--green" style={{ width: '98%' }}></div>
      </div>

      <div className="as-metric-item">
        <div className="as-metric-label">FIREWALL RESISTANCE</div>
        <div className="as-metric-value">23%</div>
        <div className="as-metric-bar as-metric-bar--red" style={{ width: '23%' }}></div>
      </div>

      <div className="as-metric-item">
        <div className="as-metric-label">DATA EXFILTRATION</div>
        <div className="as-metric-value">42.6 GB</div>
        <div className="as-metric-bar as-metric-bar--yellow" style={{ width: '65%' }}></div>
      </div>
    </div>
  )
}

function ThreatIntelligence() {
  return (
    <div className="as-intel">
      <div className="as-section-header">THREAT INTELLIGENCE</div>
      
      <div className="as-globe">
        <div className="as-globe-visual"></div>
      </div>

      <div className="as-intel-status">
        <div className="as-intel-label">GLOBAL STATUS</div>
        <div className="as-intel-value">STABLE // NO BREACHES</div>
      </div>

      <div className="as-intel-nodes">
        <div className="as-intel-label">ACTIVE NODES</div>
        <div className="as-intel-value">7,284 ONLINE</div>
        <div className="as-node-tags">
          <span className="as-node-tag">UK</span>
          <span className="as-node-tag">US</span>
          <span className="as-node-tag">DE</span>
          <span className="as-node-tag">+82</span>
        </div>
      </div>
    </div>
  )
}

function StatsBar() {
  return (
    <div className="as-stats">
      <div className="as-stat">
        <div className="as-stat-label">SUCCESSFUL TESTS</div>
        <div className="as-stat-value">1,248</div>
      </div>
      <div className="as-stat as-stat--danger">
        <div className="as-stat-label">FAILED BREACHES</div>
        <div className="as-stat-value">14</div>
      </div>
      <div className="as-stat">
        <div className="as-stat-label">NETWORK LATENCY</div>
        <div className="as-stat-value">12ms</div>
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="as-footer">
      <div className="as-footer-left">
        <span className="as-footer-status">
          <span className="as-status-dot as-status-dot--green"></span>
          KERNEL 6.4.12-X
        </span>
        <span className="as-footer-status">
          <span className="as-status-dot as-status-dot--green"></span>
          SECURE TUNNEL ESTABLISHED
        </span>
      </div>
      <div className="as-footer-right">
        © 2024 CYBER GUARDIAN AI // ALL VECTORS LOGGED
      </div>
    </footer>
  )
}

export default function AttackSimulator({ onBack, onNavigate }) {
  return (
    <div className="as-root">
      <Sidebar onBack={onBack} onNavigate={onNavigate} />
      <main className="as-main">
        <Header />
        <PageTitle />
        
        <div className="as-content">
          <div className="as-left">
            <Configuration />
            <ExecutionLog />
          </div>
          
          <div className="as-center">
            <ThreatVector />
            <StatsBar />
          </div>

          <div className="as-right">
            <SimulationMetrics />
            <ThreatIntelligence />
          </div>
        </div>

        <Footer />
      </main>
    </div>
  )
}
