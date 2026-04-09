import { useState, useEffect } from 'react'
import './ThreatDetection.css'
import api from './services/api'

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

function ThreatFeed({ threats, onRunScan, onResolve, selectedThreat, onSelectThreat }) {
  const criticalCount = threats.filter(t => t.severity === 'critical').length
  
  return (
    <div className="td-feed">
      <div className="td-feed-header">
        <h3>LIVE THREAT FEED</h3>
        <span className="td-badge td-badge--critical">{criticalCount} CRITICAL</span>
      </div>
      
      <div className="td-threats">
        {threats.length === 0 ? (
          <div style={{ padding: '20px', textAlign: 'center', color: '#39ff14' }}>
            No active threats detected. System secure.
          </div>
        ) : (
          threats.map(threat => (
            <div 
              key={threat.threat_id} 
              className={`td-threat td-threat--${threat.severity} ${selectedThreat?.threat_id === threat.threat_id ? 'td-threat--selected' : ''}`}
              onClick={() => onSelectThreat(threat)}
              style={{ cursor: 'pointer' }}
            >
              <div className="td-threat-icon">⚠</div>
              <div className="td-threat-info">
                <div className="td-threat-type">{threat.threat_type.replace(/-/g, ' ').toUpperCase()}</div>
                <div className="td-threat-meta">
                  <span>ID: {threat.threat_id}</span>
                </div>
                <div className="td-threat-details">
                  <span>🕐 {new Date(threat.timestamp).toLocaleTimeString()}</span>
                  <span>📍 {threat.ip_address}</span>
                </div>
              </div>
              <div className="td-threat-confidence">
                <div className="td-confidence-value">{threat.confidence || 95}%</div>
                <div className="td-confidence-label">CONFIDENCE</div>
                <button 
                  className="td-analyze-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelectThreat(threat)
                  }}
                >
                  ANALYZE ›
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="td-export">
        <div>
          <div className="td-export-title">Run Security Scan</div>
          <div className="td-export-desc">Detect new threats and patterns</div>
        </div>
        <button className="td-download-btn" onClick={onRunScan}>🔍</button>
      </div>
    </div>
  )
}

function ActiveAnalysis({ threat, onResolve, onQuarantine }) {
  if (!threat) {
    return (
      <div className="td-analysis">
        <div className="td-analysis-header">
          <span className="td-badge td-badge--active">SELECT A THREAT</span>
        </div>
        <div style={{ padding: '20px', textAlign: 'center', color: '#888' }}>
          Click on a threat from the feed to analyze
        </div>
      </div>
    )
  }

  return (
    <div className="td-analysis">
      <div className="td-analysis-header">
        <span className="td-badge td-badge--active">ACTIVE ANALYSIS</span>
      </div>
      
      <div className="td-analysis-id">{threat.threat_id}</div>
      
      <div className="td-analysis-actions">
        <button 
          className="td-btn td-btn--danger"
          onClick={() => onResolve(threat.threat_id)}
        >
          RESOLVE THREAT
        </button>
        <button 
          className="td-btn td-btn--secondary"
          onClick={() => onQuarantine(threat.ip_address)}
        >
          QUARANTINE IP
        </button>
      </div>

      <div className="td-analysis-data">
        <h4>SUSPICIOUS PATTERN DATA</h4>
        
        <div className="td-data-row">
          <span className="td-data-label">SOURCE IP</span>
          <span className="td-data-value">{threat.ip_address}</span>
        </div>
        <div className="td-data-row">
          <span className="td-data-label">THREAT TYPE</span>
          <span className="td-data-value">{threat.threat_type.toUpperCase()}</span>
        </div>
        <div className="td-data-row">
          <span className="td-data-label">SEVERITY</span>
          <span className="td-data-value">{threat.severity.toUpperCase()}</span>
        </div>
        <div className="td-data-row">
          <span className="td-data-label">STATUS</span>
          <span className="td-data-value">{threat.status.toUpperCase()}</span>
        </div>
        <div className="td-data-row">
          <span className="td-data-label">DETECTED AT</span>
          <span className="td-data-value">{new Date(threat.timestamp).toLocaleString()}</span>
        </div>
      </div>

      <div className="td-warning">
        <div className="td-warning-icon">⚠</div>
        <div className="td-warning-title">ANOMALY WARNING</div>
        <div className="td-warning-text">
          Threat pattern detected: <strong>{threat.threat_type}</strong>. 
          Immediate action recommended for IP <strong>{threat.ip_address}</strong>.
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

function StatsBar({ stats }) {
  return (
    <div className="td-stats">
      <div className="td-stat">
        <div className="td-stat-label">Threat Recognition</div>
        <div className="td-stat-value">{stats.detection_rate || '99.4%'}</div>
        <div className="td-stat-sublabel">EFFICIENCY</div>
        <div className="td-stat-bar td-stat-bar--green" />
      </div>
      <div className="td-stat">
        <div className="td-stat-label">Avg Response Time</div>
        <div className="td-stat-value">12ms</div>
        <div className="td-stat-sublabel">EFFICIENCY</div>
        <div className="td-stat-bar td-stat-bar--green" />
      </div>
      <div className="td-stat">
        <div className="td-stat-label">Active Threats</div>
        <div className="td-stat-value">{stats.total_threats || 0}</div>
        <div className="td-stat-sublabel">DETECTED</div>
        <div className="td-stat-bar td-stat-bar--gray" />
      </div>
      <div className="td-stat">
        <div className="td-stat-label">AI Engine Load</div>
        <div className="td-stat-value">32%</div>
        <div className="td-stat-sublabel"></div>
        <div className="td-stat-bar td-stat-bar--blue" />
      </div>
    </div>
  )
}

export default function ThreatDetection({ onBack, onNavigate }) {
  const [threats, setThreats] = useState([])
  const [selectedThreat, setSelectedThreat] = useState(null)
  const [stats, setStats] = useState({})

  useEffect(() => {
    fetchThreats()
    fetchStats()
    
    // Auto-refresh every 3 seconds
    const interval = setInterval(() => {
      fetchThreats()
      fetchStats()
    }, 3000)
    
    return () => clearInterval(interval)
  }, [])

  const fetchThreats = async () => {
    try {
      const data = await api.getThreats()
      setThreats(data.threats || [])
    } catch (error) {
      console.error('Failed to fetch threats:', error)
    }
  }

  const fetchStats = async () => {
    try {
      const data = await api.getThreats()
      setStats(data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }

  const handleRunScan = async () => {
    try {
      const result = await api.runSecurityScan()
      alert(`✅ Security Scan Complete!\n\nThreats Detected: ${result.threats_detected}\nRisk Level: ${result.risk_level}\n\nRecommendations:\n${result.recommendations.join('\n')}`)
      await fetchThreats()
      await fetchStats()
    } catch (error) {
      console.error('Security scan failed:', error)
      alert('❌ Security scan failed. Make sure the backend is running.')
    }
  }

  const handleResolve = async (threatId) => {
    try {
      const result = await api.resolveThreat(threatId)
      alert(`✅ ${result.message}`)
      setSelectedThreat(null)
      await fetchThreats()
    } catch (error) {
      console.error('Failed to resolve threat:', error)
      alert('❌ Failed to resolve threat. Make sure the backend is running.')
    }
  }

  const handleQuarantine = async (ipAddress) => {
    try {
      const result = await api.blockIP(ipAddress, 'Quarantined from threat detection')
      alert(`✅ ${result.message}\n\nIP ${ipAddress} has been quarantined.`)
      await fetchThreats()
    } catch (error) {
      console.error('Failed to quarantine IP:', error)
      alert('❌ Failed to quarantine IP. Make sure the backend is running.')
    }
  }

  return (
    <div className="td-root">
      <Sidebar onBack={onBack} onNavigate={onNavigate} />
      <main className="td-main">
        <Header />
        <EngineStatus />
        
        <div className="td-content">
          <div className="td-left">
            <ThreatFeed 
              threats={threats}
              onRunScan={handleRunScan}
              onResolve={handleResolve}
              selectedThreat={selectedThreat}
              onSelectThreat={setSelectedThreat}
            />
          </div>
          
          <div className="td-right">
            <ActiveAnalysis 
              threat={selectedThreat}
              onResolve={handleResolve}
              onQuarantine={handleQuarantine}
            />
            <GeoMap />
          </div>
        </div>

        <StatsBar stats={stats} />
      </main>
    </div>
  )
}
