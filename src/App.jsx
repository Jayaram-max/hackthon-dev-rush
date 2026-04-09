import { useState } from 'react'
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'
import LandingPage from './LandingPage'
import Dashboard from './Dashboard'
import ThreatDetection from './ThreatDetection'
import AttackSimulator from './AttackSimulator'
import DefenceSystem from './DefenceSystem'
import LogsEvents from './LogsEvents'
import Settings from './Settings'

function App() {
  const [page, setPage] = useState('landing')

  return (
    <>
      {page === 'landing' && (
        <LandingPage 
          onLaunch={() => setPage('dashboard')} 
          authComponents={{
            Show,
            SignInButton,
            SignUpButton,
            UserButton
          }}
        />
      )}
      {page === 'dashboard' && <Dashboard onBack={() => setPage('landing')} onNavigate={setPage} />}
      {page === 'threat' && <ThreatDetection onBack={() => setPage('dashboard')} onNavigate={setPage} />}
      {page === 'attack' && <AttackSimulator onBack={() => setPage('dashboard')} onNavigate={setPage} />}
      {page === 'defence' && <DefenceSystem onBack={() => setPage('dashboard')} onNavigate={setPage} />}
      {page === 'logs' && <LogsEvents onBack={() => setPage('dashboard')} onNavigate={setPage} />}
      {page === 'settings' && <Settings onBack={() => setPage('dashboard')} onNavigate={setPage} />}
    </>
  )
}

export default App
