import { useState, useEffect } from 'react'
import './AttackSimulator.css'
import api from './services/api'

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

function Configuration({ onAttackRun, isRunning, autoMode, onToggleAutoMode }) {
  const [selectedAttack, setSelectedAttack] = useState('sql-injection')
  const [targetIP, setTargetIP] = useState('192.168.1.105')

  const handleRunAttack = async () => {
    await onAttackRun(selectedAttack)
  }

  return (
    <div className="as-config">
      <div className="as-section-header">
        <span className="as-status-dot as-status-dot--green"></span>
        CONFIGURATION
      </div>
      
      <div className="as-form-group">
        <label>VECTOR TYPE</label>
        <select 
          className="as-select"
          value={selectedAttack}
          onChange={(e) => setSelectedAttack(e.target.value)}
          disabled={isRunning || autoMode}
        >
          <option value="sql-injection">SQL Injection (Blind)</option>
          <option value="xss">XSS Attack</option>
          <option value="ddos">DDoS Simulation</option>
          <option value="brute-force">Brute Force Attack</option>
          <option value="port-scan">Port Scan</option>
        </select>
      </div>

      <div className="as-form-group">
        <label>TARGET NODE</label>
        <div className="as-input-group">
          <input 
            type="text" 
            value={targetIP} 
            onChange={(e) => setTargetIP(e.target.value)}
            disabled={isRunning || autoMode}
          />
          <button className="as-input-btn">⊡</button>
        </div>
      </div>

      <button 
        className="as-btn as-btn--danger"
        onClick={handleRunAttack}
        disabled={isRunning || autoMode}
      >
        {isRunning ? '⚡ RUNNING...' : '⚡ RUN ATTACK'}
      </button>
      
      <button 
        className={`as-btn ${autoMode ? 'as-btn--danger' : 'as-btn--secondary'}`}
        onClick={onToggleAutoMode}
      >
        {autoMode ? '🔴 STOP AUTO MODE' : '🔄 AUTO MODE'}
      </button>
    </div>
  )
}

function ExecutionLog({ logs }) {
  return (
    <div className="as-log">
      <div className="as-section-header">EXECUTION LOG</div>
      <div className="as-log-content">
        {logs.length === 0 ? (
          <div className="as-log-line as-log-line--info">
            <span className="as-log-time">[--:--:--]</span>
            <span className="as-log-msg">Awaiting attack simulation...</span>
          </div>
        ) : (
          logs.slice(-10).reverse().map((log, i) => (
            <div key={i} className={`as-log-line as-log-line--${log.severity || 'info'}`}>
              <span className="as-log-time">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
              <span className="as-log-msg">{log.message}</span>
            </div>
          ))
        )}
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

function StatsBar({ stats }) {
  return (
    <div className="as-stats">
      <div className="as-stat">
        <div className="as-stat-label">TOTAL ATTACKS</div>
        <div className="as-stat-value">{stats.total_attacks || 0}</div>
      </div>
      <div className="as-stat as-stat--danger">
        <div className="as-stat-label">ACTIVE THREATS</div>
        <div className="as-stat-value">{stats.active_threats || 0}</div>
      </div>
      <div className="as-stat">
        <div className="as-stat-label">BLOCKED IPs</div>
        <div className="as-stat-value">{stats.blocked_ips_count || 0}</div>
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
  const [logs, setLogs] = useState([])
  const [stats, setStats] = useState({})
  const [isRunning, setIsRunning] = useState(false)
  const [autoMode, setAutoMode] = useState(false)

  // Fetch initial data
  useEffect(() => {
    fetchLogs()
    fetchStats()
    
    // Poll for updates every 3 seconds
    const interval = setInterval(() => {
      fetchLogs()
      fetchStats()
    }, 3000)
    
    return () => clearInterval(interval)
  }, [])

  const fetchLogs = async () => {
    try {
      const data = await api.getRecentLogs(20)
      setLogs(data.logs || [])
    } catch (error) {
      console.error('Failed to fetch logs:', error)
    }
  }

  const fetchStats = async () => {
    try {
      const data = await api.getDashboardStats()
      setStats(data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }

  const handleRunAttack = async (attackType) => {
    setIsRunning(true)
    try {
      const result = await api.simulateAttack(attackType)
      console.log('Attack simulated:', result)
      
      // Refresh logs and stats immediately
      await fetchLogs()
      await fetchStats()
      
      // Show success notification
      alert(`✅ Attack Simulated!\n\nType: ${result.attack_type}\nIP: ${result.ip_address}\nMessage: ${result.message}`)
    } catch (error) {
      console.error('Attack simulation failed:', error)
      alert('❌ Attack simulation failed. Make sure the backend is running.')
    } finally {
      setIsRunning(false)
    }
  }

  const handleToggleAutoMode = async () => {
    try {
      const newMode = !autoMode
      const result = await api.toggleAutoMode(newMode)
      setAutoMode(newMode)
      
      alert(newMode ? 
        '🔴 Auto-attack mode ENABLED! Attacks will be generated automatically.' : 
        '🟢 Auto-attack mode DISABLED.'
      )
    } catch (error) {
      console.error('Failed to toggle auto mode:', error)
      alert('❌ Failed to toggle auto mode. Make sure the backend is running.')
    }
  }

  return (
    <div className="as-root">
      <Sidebar onBack={onBack} onNavigate={onNavigate} />
      <main className="as-main">
        <Header />
        <PageTitle />
        
        <div className="as-content">
          <div className="as-left">
            <Configuration 
              onAttackRun={handleRunAttack}
              isRunning={isRunning}
              autoMode={autoMode}
              onToggleAutoMode={handleToggleAutoMode}
            />
            <ExecutionLog logs={logs} />
          </div>
          
          <div className="as-center">
            <ThreatVector />
            <StatsBar stats={stats} />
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
