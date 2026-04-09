import './ThreatDetection.css'

const THREATS = [
  {
    id: 'THR-8921-X',
    type: 'Brute Force Attempt',
    confidence: 99,
    severity: 'critical',
    timestamp: '14:02:11',
    ip: '185.192.0.41'
  },
  {
    id: 'THR-7742-B',
    type: 'Credential Stuffing',
    confidence: 72,
    severity: 'medium',
    timestamp: '14:01:48',
    ip: '16.2.198.102'
  },
  {
    id: 'THR-4402-D',
    type: 'SQL Injection Pattern',
    confidence: 98,
    severity: 'critical',
    timestamp: '14:02:10',
    ip: '93.110.4.15'
  }
]

const STATS = [
  { label: 'Threat Recognition', value: '99.4%', sublabel: '4% EFFICIENCY', color: 'green' },
  { label: 'Avg Response Time', value: '12ms', sublabel: '4% EFFICIENCY', color: 'green' },
  { label: 'Neutralized Today', value: '8,214', sublabel: 'SIGMA-CLASS ONLY', color: 'gray' },
  { label: 'AI Engine Load', value: '32%', sublabel: '', color: 'blue' }
]

function Sidebar({ onBack, onNavigate }) {
  return (
    <aside className="td-sidebar">
      <div className="td-logo" onClick={onBack} style={{ cursor: 'pointer' }}>
        <h1>CYBER GUARDIAN</h1>
        <p>MISSION CONTROL</p>
      </div>
      
      <nav className="td-nav">
        <a href="#" className="td-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('dashboard'); }}>
          <span className="td-icon">⊞</span>
          <span>DASHBOARD</span>
        </a>
        <a href="#" className="td-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('attack'); }}>
          <span className="td-icon">⚔</span>
          <span>ATTACK SIMULATOR</span>
        </a>
        <a href="#" className="td-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('logs'); }}>
          <span className="td-icon">📊</span>
          <span>LOGS</span>
        </a>
        <a href="#" className="td-nav-item td-nav-item--active">
          <span className="td-icon">◎</span>
          <span>THREAT DETECTION</span>
        </a>
        <a href="#" className="td-nav-item" onClick={(e) => { e.preventDefault(); onNavigate?.('defence'); }}>
          <span className="td-icon">🛡</span>
          <span>DEFENCE SYSTEM</span>
        </a>
        <a href="#" className="td-nav-item">
          <span className="td-icon">⚙</span>
          <span>SETTINGS</span>
        </a>
      </nav>

      <div className="td-operator">
        <div className="td-operator-avatar">👤</div>
        <div>
          <div className="td-operator-name">OPERATOR_01</div>
          <div className="td-operator-role">ANALYST TIER-III</div>
        </div>
      </div>
    </aside>
  )
}

function Header() {
  return (
    <header className="td-header">
      <div className="td-search">
        <span className="td-search-icon">🔍</span>
        <input type="text" placeholder="QUERY THREAT DATABASE..." />
      </div>
      
      <div className="td-header-actions">
        <button className="td-icon-btn">🔔</button>
        <button className="td-icon-btn">⚙</button>
        <button className="td-status-btn">
          <span className="td-status-dot"></span>
          SYSTEM SECURE
        </button>
      </div>
    </header>
  )
}

function EngineStatus() {
  return (
    <div className="td-engine">
      <div className="td-engine-header">
        <div>
          <h2>Detection Engine: <span className="td-green">ACTIVE</span></h2>
          <div className="td-engine-meta">
            <span>v4.2.0-SIGMA</span>
            <span>SCANNING 142 NODES/SEC</span>
          </div>
        </div>
        <div className="td-integrity">
          <div className="td-integrity-label">SYSTEM INTEGRITY</div>
          <div className="td-integrity-bars">
            {[100, 100, 100, 100, 80, 100, 100].map((h, i) => (
              <div key={i} className="td-bar" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ThreatFeed() {
  return (
    <div className="td-feed">
      <div className="td-feed-header">
        <h3>LIVE THREAT FEED</h3>
        <span className="td-badge td-badge--critical">3 CRITICAL</span>
      </div>
      
      <div className="td-threats">
        {THREATS.map(threat => (
          <div key={threat.id} className={`td-threat td-threat--${threat.severity}`}>
            <div className="td-threat-icon">⚠</div>
            <div className="td-threat-info">
              <div className="td-threat-type">{threat.type}</div>
              <div className="td-threat-meta">
                <span>ID: {threat.id}</span>
              </div>
              <div className="td-threat-details">
                <span>🕐 {threat.timestamp}</span>
                <span>📍 {threat.ip}</span>
              </div>
            </div>
            <div className="td-threat-confidence">
              <div className="td-confidence-value">{threat.confidence}%</div>
              <div className="td-confidence-label">CONFIDENCE</div>
              <button className="td-analyze-btn">ANALYZE ›</button>
            </div>
          </div>
        ))}
      </div>

      <div className="td-export">
        <div>
          <div className="td-export-title">Export Threat Intelligence</div>
          <div className="td-export-desc">Generate STIX/TAXI compatible report.</div>
        </div>
        <button className="td-download-btn">⬇</button>
      </div>
    </div>
  )
}

function ActiveAnalysis() {
  return (
    <div className="td-analysis">
      <div className="td-analysis-header">
        <span className="td-badge td-badge--active">ACTIVE ANALYSIS</span>
      </div>
      
      <div className="td-analysis-id">THR-8921-X</div>
      
      <div className="td-analysis-actions">
        <button className="td-btn td-btn--danger">TERMINATE SESSION</button>
        <button className="td-btn td-btn--secondary">QUARANTINE</button>
      </div>

      <div className="td-analysis-data">
        <h4>SUSPICIOUS PATTERN DATA</h4>
        
        <div className="td-data-row">
          <span className="td-data-label">SOURCE IP</span>
          <span className="td-data-value">185.122.0.41</span>
        </div>
        <div className="td-data-row">
          <span className="td-data-label">DESTINATION</span>
          <span className="td-data-value">CORP-DB-03</span>
        </div>
        <div className="td-data-row">
          <span className="td-data-label">PROTOCOL</span>
          <span className="td-data-value">SSH/SFTP (22)</span>
        </div>
        <div className="td-data-row">
          <span className="td-data-label">GEO-REGION</span>
          <span className="td-data-value">MOSCOW, RU</span>
        </div>
        <div className="td-data-row">
          <span className="td-data-label">PACKET SIZE</span>
          <span className="td-data-value">14.2 KB (UNUSUAL)</span>
        </div>
      </div>

      <div className="td-warning">
        <div className="td-warning-icon">⚠</div>
        <div className="td-warning-title">ANOMALY WARNING</div>
        <div className="td-warning-text">
          Sequence matches known "Cyclops" ransomware propagation pattern. 
          Unauthorized entry attempt detected against high-value asset <strong>FIN-RECORDS-01</strong>.
        </div>
      </div>
    </div>
  )
}

function GeoMap() {
  return (
    <div className="td-map">
      <div className="td-map-coords">55.7558° N, 37.6173° E</div>
      <div className="td-map-visual">
        <div className="td-map-pin">📍</div>
        <div className="td-map-label">GEOLOCANANWORK</div>
      </div>
    </div>
  )
}

function StatsBar() {
  return (
    <div className="td-stats">
      {STATS.map((stat, i) => (
        <div key={i} className="td-stat">
          <div className="td-stat-label">{stat.label}</div>
          <div className="td-stat-value">{stat.value}</div>
          {stat.sublabel && <div className="td-stat-sublabel">{stat.sublabel}</div>}
          <div className={`td-stat-bar td-stat-bar--${stat.color}`} />
        </div>
      ))}
    </div>
  )
}

export default function ThreatDetection({ onBack, onNavigate }) {
  return (
    <div className="td-root">
      <Sidebar onBack={onBack} onNavigate={onNavigate} />
      <main className="td-main">
        <Header />
        <EngineStatus />
        
        <div className="td-content">
          <div className="td-left">
            <ThreatFeed />
          </div>
          
          <div className="td-right">
            <ActiveAnalysis />
            <GeoMap />
          </div>
        </div>

        <StatsBar />
      </main>
    </div>
  )
}
