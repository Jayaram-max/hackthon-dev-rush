import { useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import Spline from '@splinetool/react-spline'
import './LandingPage.css'

const NAV_LINKS = [
  { name: 'Platform', href: '#' },
  { name: 'Threat Intelligence', href: '#' },
  { name: 'Case Studies', href: '#' },
  { name: 'Documentation', href: '#' }
]

// Floating AI Assistant Bot with OpenAI API
function FloatingAIBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hello! I\'m your Cyber Guardian AI assistant. How can I help secure your infrastructure today?' }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const callOpenAI = async (userMessage) => {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are Guardian AI, a cybersecurity assistant for Cyber Guardian AI platform. You help users understand cybersecurity, threat detection, and our Kinetic Sentinel system. Keep responses concise, professional, and focused on cybersecurity topics. Mention features like 99.8% threat neutralization, autonomous response systems, and real-time monitoring when relevant.'
            },
            {
              role: 'user',
              content: userMessage
            }
          ],
          max_tokens: 150,
          temperature: 0.7
        })
      })

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }

      const data = await response.json()
      return data.choices[0].message.content
    } catch (error) {
      console.error('OpenAI API Error:', error)
      // Fallback responses if API fails
      const fallbackResponses = [
        'I can help you understand our threat detection capabilities with 99.8% accuracy.',
        'Our Kinetic Sentinel provides autonomous response to cyber threats in real-time.',
        'Would you like to know more about our advanced security protocols?',
        'I can guide you through our comprehensive cyber defense solutions.',
        'Let me help you explore how we protect against zero-day vulnerabilities.'
      ]
      return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
    }
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return
    
    const userMessage = { type: 'user', text: inputValue }
    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Add typing indicator
    const typingMessage = { type: 'bot', text: 'Guardian AI is typing...', isTyping: true }
    setMessages(prev => [...prev, typingMessage])

    try {
      const aiResponse = await callOpenAI(inputValue)
      
      // Remove typing indicator and add real response
      setMessages(prev => {
        const withoutTyping = prev.filter(msg => !msg.isTyping)
        return [...withoutTyping, { type: 'bot', text: aiResponse }]
      })
    } catch (error) {
      // Remove typing indicator and add error message
      setMessages(prev => {
        const withoutTyping = prev.filter(msg => !msg.isTyping)
        return [...withoutTyping, { 
          type: 'bot', 
          text: 'I apologize, but I\'m experiencing technical difficulties. Please try again or contact our support team.' 
        }]
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="cg-ai-chat"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <motion.div 
              className="cg-chat-header"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
            >
              <div className="cg-chat-title">
                <motion.div 
                  className="cg-chat-avatar"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  🤖
                </motion.div>
                <div>
                  <div className="cg-chat-name">Guardian AI</div>
                  <motion.div 
                    className="cg-chat-status"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {isLoading ? 'Thinking...' : 'Online'}
                  </motion.div>
                </div>
              </div>
              <motion.button 
                className="cg-chat-close" 
                onClick={() => setIsOpen(false)}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                ×
              </motion.button>
            </motion.div>
            
            <div className="cg-chat-messages">
              <AnimatePresence>
                {messages.map((msg, i) => (
                  <motion.div 
                    key={i} 
                    className={`cg-message cg-message--${msg.type}`}
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.8 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  >
                    <motion.div 
                      className={`cg-message-text ${msg.isTyping ? 'cg-message-typing' : ''}`}
                      whileHover={{ scale: 1.02 }}
                    >
                      {msg.text}
                    </motion.div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            <motion.div 
              className="cg-chat-input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
            >
              <motion.input
                type="text"
                placeholder="Ask about our security solutions..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                disabled={isLoading}
                whileFocus={{ scale: 1.02 }}
              />
              <motion.button 
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                className={isLoading ? 'cg-btn-loading' : ''}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isLoading ? '...' : 'Send'}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Floating Button */}
      <motion.button 
        className={`cg-ai-button ${isOpen ? 'cg-ai-button--open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ 
          type: "spring", 
          stiffness: 300, 
          damping: 20,
          delay: 2
        }}
        whileHover={{ 
          scale: 1.1,
          boxShadow: "0 6px 30px rgba(57, 255, 20, 0.8)"
        }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {isOpen ? '×' : 'ASK AI'}
        </motion.span>
      </motion.button>
    </>
  )
}

const FEATURES = [
  {
    title: 'Adaptive Simulation',
    desc: 'Dynamically generate adversarial environments that evolve based on your infrastructure\'s specific topology and historical breach data.',
    visual: 'LOADING THREAT VECTOR [0.1s]... OK'
  },
  {
    title: 'Neural Threat Detection',
    desc: 'Leverage deep-learning models trained on global SOC data to identify micro-anomalies that traditional tools miss.',
    visual: 'SCANNING NETWORK... 99.8% CERTAINTY'
  },
  {
    title: 'Autonomous Response',
    desc: 'Automated containment protocols that execute within milliseconds of breach detection, isolating compromised segments instantly.',
    visual: 'CONTAINMENT PROTOCOL [ACTIVE]'
  },
  {
    title: 'Real-time Intelligence',
    desc: 'Continuous sync with the Kinetic Global Index to provide real-time updates on emerging threats from the dark web.',
    visual: 'SYNCING GLOBAL DB... UPDATED'
  }
]

const STATS = [
  { value: '10M+', label: 'SIMULATED ATTACKS' },
  { value: '99.9%', label: 'DETECTION RATE' },
  { value: 'GLOBAL', label: 'NODES CONNECTED' }
]

function Navbar({ onLaunch, authComponents }) {
  const { Show, SignInButton, SignUpButton, UserButton } = authComponents || {}
  
  return (
    <motion.nav 
      className="cg-nav"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="cg-container">
        <motion.a 
          href="/" 
          className="cg-logo"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          CYBER GUARDIAN <span className="cg-green">AI</span>
        </motion.a>
        <ul className="cg-nav-links">
          {NAV_LINKS.map((link, i) => (
            <motion.li 
              key={link.name}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
            >
              <motion.a 
                href={link.href}
                whileHover={{ color: "var(--accent-green)" }}
                transition={{ duration: 0.2 }}
              >
                {link.name}
              </motion.a>
            </motion.li>
          ))}
        </ul>
        <motion.div 
          className="cg-nav-actions"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {Show ? (
            <>
              <Show when="signed-out">
                <SignInButton>
                  <motion.button 
                    className="cg-btn-login"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    SIGN IN
                  </motion.button>
                </SignInButton>
                <SignUpButton>
                  <motion.button 
                    className="cg-btn-primary"
                    whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(57, 255, 20, 0.6)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    SIGN UP
                  </motion.button>
                </SignUpButton>
              </Show>
              <Show when="signed-in">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  <UserButton />
                </motion.div>
                <motion.button 
                  onClick={onLaunch} 
                  className="cg-btn-primary"
                  whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(57, 255, 20, 0.6)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  LAUNCH COMMAND
                </motion.button>
              </Show>
            </>
          ) : (
            <>
              <motion.a 
                href="#" 
                className="cg-btn-login"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                LOGIN
              </motion.a>
              <motion.button 
                onClick={onLaunch} 
                className="cg-btn-primary"
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(57, 255, 20, 0.6)" }}
                whileTap={{ scale: 0.95 }}
              >
                LAUNCH COMMAND
              </motion.button>
            </>
          )}
        </motion.div>
      </div>
    </motion.nav>
  )
}

function Hero({ onLaunch, authComponents }) {
  const { Show, SignInButton } = authComponents || {}
  
  return (
    <section className="cg-hero">
      <motion.div 
        className="cg-hero-bg"
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.05, 0.08, 0.05]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="cg-hero-spline"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
      >
        <Spline 
          scene="https://prod.spline.design/W8L4YGeexfVGr2lc/scene.splinecode"
          onLoad={() => console.log('Spline loaded successfully')}
          onError={(error) => console.error('Spline loading error:', error)}
        />
      </motion.div>
      <div className="cg-container">
        <motion.div 
          className="cg-eyebrow"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          SYSTEM STATUS: ACTIVE // NO THREATS
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
        >
          THE KINETIC<br />
          <motion.span 
            className="cg-green"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            SENTINEL
          </motion.span>
        </motion.h1>
        <motion.p 
          className="cg-hero-desc"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Simulate. Detect. Neutralize. The ultimate cyber range powered by autonomous intelligence for modern high-stakes security teams.
        </motion.p>
        <motion.div 
          className="cg-hero-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          {Show ? (
            <Show when="signed-in">
              <motion.button 
                onClick={onLaunch} 
                className="cg-btn-primary"
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 0 30px rgba(57, 255, 20, 0.8)",
                  y: -2
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                LAUNCH COMMAND
              </motion.button>
            </Show>
          ) : (
            <motion.button 
              onClick={onLaunch} 
              className="cg-btn-primary"
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 0 30px rgba(57, 255, 20, 0.8)",
                y: -2
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              LAUNCH COMMAND
            </motion.button>
          )}
          <motion.a 
            href="#" 
            className="cg-btn-demo"
            whileHover={{ scale: 1.05, x: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <motion.span 
              className="cg-icon-play"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              ▶
            </motion.span>
            WATCH DEMO
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <motion.section 
      className="cg-features"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="cg-container">
        <motion.div 
          className="cg-section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <motion.div 
              className="cg-eyebrow"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              CORE CAPABILITIES
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Evolved Defense Layers
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Our platform orchestrates a multi-layered offensive and defensive strategy, ensuring zero-day vulnerabilities are mitigated before they reach production.
          </motion.p>
        </motion.div>
        <div className="cg-features-grid">
          {FEATURES.map((f, i) => (
            <motion.div 
              key={i} 
              className="cg-feature-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ 
                y: -5,
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
            >
              <motion.div 
                className="cg-feature-icon"
                whileHover={{ 
                  scale: 1.1,
                  rotate: 5,
                  boxShadow: "0 0 20px rgba(57, 255, 20, 0.3)"
                }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </motion.div>
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
              >
                {f.title}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
              >
                {f.desc}
              </motion.p>
              <motion.div 
                className="cg-feature-visual"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.4, duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
              >
                {f.visual}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

function MissionControl() {
  return (
    <motion.section 
      className="cg-mission"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="cg-container">
        <motion.div 
          className="cg-eyebrow"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          VISUAL INTERFACE
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Peek into Mission Control
        </motion.h2>
        <motion.div 
          className="cg-mission-screen"
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 50px 120px rgba(0,0,0,0.7), 0 0 60px rgba(57, 255, 20, 0.2)"
          }}
        >
          <motion.div 
            className="cg-screen-ui"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <motion.div 
              className="cg-screen-top"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              <span>NODE: UK-CENT-1</span>
              <span style={{ marginLeft: 'auto' }}>SENTINEL v2.4</span>
            </motion.div>
            <div className="cg-screen-body">
              <motion.div 
                style={{ borderRight: '1px solid rgba(57, 255, 20, 0.1)', padding: '20px' }}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div 
                    key={i} 
                    style={{
                      height: '6px',
                      background: 'rgba(57, 255, 20, 0.2)',
                      marginBottom: '12px',
                      width: i % 2 === 0 ? '100%' : '60%',
                      borderRadius: '2px'
                    }}
                    initial={{ width: 0 }}
                    whileInView={{ width: i % 2 === 0 ? '100%' : '60%' }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.4 + i * 0.1, duration: 0.5 }}
                  />
                ))}
              </motion.div>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <motion.div 
                  className="cg-map-placeholder"
                  animate={{ 
                    opacity: [0.08, 0.12, 0.08],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <motion.div 
                  style={{
                    position: 'relative',
                    border: '2px solid rgba(57, 255, 20, 0.3)',
                    borderRadius: '50%',
                    width: '200px',
                    height: '200px',
                    boxShadow: '0 0 40px rgba(57, 255, 20, 0.2), inset 0 0 40px rgba(57, 255, 20, 0.1)'
                  }}
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.6, duration: 1, ease: "easeOut" }}
                />
              </div>
              <motion.div 
                style={{ borderLeft: '1px solid rgba(57, 255, 20, 0.1)', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.8, duration: 0.6 }}
              >
                <motion.div 
                  style={{ fontSize: '11px', color: 'var(--accent-green)', fontWeight: '600', letterSpacing: '1px' }}
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  UPLINK: 1.2GB/S
                </motion.div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '1px' }}>THREATS: 0</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '1px' }}>STATUS: ACTIVE</div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}

function Stats() {
  return (
    <motion.section 
      className="cg-stats"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="cg-container">
        <div className="cg-stats-grid">
          {STATS.map((s, i) => (
            <motion.div 
              key={i} 
              className="cg-stat-item"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              whileHover={{ 
                scale: 1.05,
                y: -5,
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
            >
              <motion.h4
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: i * 0.2 + 0.3, 
                  duration: 0.6,
                  type: "spring",
                  stiffness: 200,
                  damping: 15
                }}
              >
                {s.value}
              </motion.h4>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 + 0.5, duration: 0.6 }}
              >
                {s.label}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

function CTA({ onLaunch }) {
  return (
    <motion.section 
      className="cg-cta"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="cg-container">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Secure Your<br />Infrastructure Today
        </motion.h2>
        <motion.div 
          className="cg-cta-btns"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <motion.button 
            onClick={onLaunch} 
            className="cg-btn-primary"
            whileHover={{ 
              scale: 1.05, 
              boxShadow: "0 0 40px rgba(57, 255, 20, 0.8)",
              y: -3
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            DEPLOY SENTINEL
          </motion.button>
          <motion.a 
            href="#" 
            className="cg-btn-outline"
            whileHover={{ 
              scale: 1.05,
              borderColor: "var(--accent-green)",
              boxShadow: "0 0 20px rgba(57, 255, 20, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            SPEAK TO AN ARCHITECT
          </motion.a>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          TRUSTED BY OVER 500+ FORTUNE 500 ENTERPRISES AND GOVERNMENT AGENCIES.
        </motion.p>
      </div>
    </motion.section>
  )
}

function Footer() {
  return (
    <motion.footer 
      className="cg-footer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="cg-container">
        <motion.a 
          href="/" 
          className="cg-logo"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          CYBER GUARDIAN <span className="cg-green">AI</span>
        </motion.a>
        <motion.div 
          className="cg-footer-links"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {['Privacy Protocol', 'Terms of Engagement', 'System Status'].map((link, i) => (
            <motion.a 
              key={link}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
              whileHover={{ 
                color: "var(--accent-green)",
                y: -2
              }}
            >
              {link}
            </motion.a>
          ))}
        </motion.div>
        <motion.p 
          className="cg-copy"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          © 2025 CYBER GUARDIAN AI. SECURED BY THE KINETIC SENTINEL.
        </motion.p>
      </div>
    </motion.footer>
  )
}

function LaunchCommand({ onLaunch }) {
  const [command, setCommand] = useState('')
  const [isExecuting, setIsExecuting] = useState(false)
  const [commandHistory, setCommandHistory] = useState([])
  const [showError, setShowError] = useState(false)
  const [cursorBlink, setCursorBlink] = useState(true)

  // Cursor blink effect
  useState(() => {
    const interval = setInterval(() => {
      setCursorBlink(prev => !prev)
    }, 530)
    return () => clearInterval(interval)
  }, [])

  const validCommands = ['launch', 'start', 'deploy', 'init', 'run', 'execute']

  const handleExecute = () => {
    if (!command.trim()) return

    const cmd = command.toLowerCase().trim()
    const isValid = validCommands.some(validCmd => cmd.includes(validCmd))

    if (isValid) {
      setCommandHistory(prev => [...prev, { cmd: command, success: true }])
      setIsExecuting(true)
      setShowError(false)
      
      setTimeout(() => {
        onLaunch()
      }, 2000)
    } else {
      setCommandHistory(prev => [...prev, { cmd: command, success: false }])
      setShowError(true)
      setTimeout(() => setShowError(false), 3000)
    }
    
    setCommand('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleExecute()
    } else if (e.key === 'Tab') {
      e.preventDefault()
      setCommand('launch')
    }
  }

  return (
    <motion.section 
      className="cg-launch-command"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="cg-launch-bg"
        animate={{ 
          opacity: [0.03, 0.06, 0.03],
          scale: [1, 1.05, 1]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <div className="cg-container">
        <motion.div 
          className="cg-eyebrow"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ●
          </motion.span>
          COMMAND LINE INTERFACE
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Execute Launch Sequence
        </motion.h2>
        <motion.p
          style={{ 
            color: 'var(--text-muted)', 
            fontSize: '14px', 
            marginTop: '12px',
            textAlign: 'center'
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          Type commands: launch | start | deploy | init | run | execute
        </motion.p>
        <motion.div 
          className="cg-terminal"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8, type: "spring", stiffness: 100 }}
          whileHover={{ 
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5), 0 0 60px rgba(57, 255, 20, 0.15)"
          }}
        >
          <motion.div 
            className="cg-terminal-header"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <div className="cg-terminal-dots">
              <motion.span
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
              />
              <motion.span
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
              />
              <motion.span
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <motion.div 
              className="cg-terminal-title"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              sentinel@guardian-ai:~$
            </motion.div>
          </motion.div>
          <div className="cg-terminal-body">
            <motion.div 
              className="cg-terminal-line"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <span className="cg-terminal-prompt">$</span>
              <motion.span 
                className="cg-terminal-text"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                ./sentinel --status
              </motion.span>
            </motion.div>
            <div className="cg-terminal-output">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                System Status: <motion.span 
                  style={{ color: 'var(--accent-green)' }}
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  READY
                </motion.span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.5 }}
              >
                Threat Level: <span style={{ color: 'var(--accent-green)' }}>MINIMAL</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.1, duration: 0.5 }}
              >
                Defense Grid: <span style={{ color: 'var(--accent-green)' }}>ONLINE</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                Neural Network: <span style={{ color: 'var(--accent-green)' }}>ACTIVE</span>
              </motion.div>
            </div>

            {/* Command History */}
            <AnimatePresence>
              {commandHistory.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ marginTop: '16px' }}
                >
                  <div className="cg-terminal-line">
                    <span className="cg-terminal-prompt">$</span>
                    <span className="cg-terminal-text">{item.cmd}</span>
                  </div>
                  <div className="cg-terminal-output">
                    {item.success ? (
                      <motion.div 
                        style={{ color: 'var(--accent-green)' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        ✓ Command accepted
                      </motion.div>
                    ) : (
                      <motion.div 
                        style={{ color: '#ff5f56' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        ✗ Invalid command. Try: launch, start, deploy
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Current Input Line */}
            <motion.div 
              className="cg-terminal-line" 
              style={{ marginTop: '20px' }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.3, duration: 0.5 }}
            >
              <motion.span 
                className="cg-terminal-prompt"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                $
              </motion.span>
              <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
                <motion.input
                  type="text"
                  className="cg-terminal-input"
                  placeholder="Type command and press Enter..."
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isExecuting}
                  whileFocus={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                {!command && cursorBlink && (
                  <motion.span
                    style={{
                      position: 'absolute',
                      left: '2px',
                      width: '8px',
                      height: '16px',
                      background: 'var(--accent-green)',
                      opacity: 0.7
                    }}
                    animate={{ opacity: [0, 0.7, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
              </div>
            </motion.div>

            {/* Execution Animation */}
            <AnimatePresence>
              {isExecuting && (
                <motion.div 
                  className="cg-terminal-output"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <motion.span
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    >
                      [●●●]
                    </motion.span>
                    {' '}Initializing Kinetic Sentinel...
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <motion.span
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    >
                      [●●●]
                    </motion.span>
                    {' '}Loading defense protocols...
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <motion.span
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    >
                      [●●●]
                    </motion.span>
                    {' '}Establishing secure connection...
                  </motion.div>
                  <motion.div 
                    style={{ color: 'var(--accent-green)' }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.2, type: "spring" }}
                  >
                    ✓ Launch sequence initiated - Redirecting...
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Message */}
            <AnimatePresence>
              {showError && (
                <motion.div 
                  className="cg-terminal-output"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  style={{ color: '#ff5f56', marginTop: '12px' }}
                >
                  <motion.div
                    animate={{ x: [-2, 2, -2, 2, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    ⚠ Invalid command. Valid commands: launch, start, deploy, init, run, execute
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <motion.div 
            className="cg-terminal-footer"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.4, duration: 0.5 }}
          >
            <motion.div style={{ fontSize: '11px', color: 'var(--text-muted)', marginRight: 'auto' }}>
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                TIP:
              </motion.span>
              {' '}Press TAB for autocomplete
            </motion.div>
            <motion.button 
              onClick={() => {
                setIsExecuting(true)
                setTimeout(() => onLaunch(), 2000)
              }}
              className="cg-btn-terminal"
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 0 25px rgba(57, 255, 20, 0.6)",
                y: -2
              }}
              whileTap={{ scale: 0.95 }}
              disabled={isExecuting}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
            >
              <motion.span
                animate={isExecuting ? { 
                  rotate: 360,
                  transition: { duration: 1, repeat: Infinity, ease: "linear" }
                } : {}}
              >
                {isExecuting ? '⟳' : '→'}
              </motion.span>
              {' '}
              {isExecuting ? 'LAUNCHING...' : 'QUICK LAUNCH'}
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Additional Info Cards */}
        <motion.div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '20px', 
            marginTop: '40px' 
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          {[
            { icon: '⚡', title: 'Instant Deploy', desc: 'Launch in milliseconds' },
            { icon: '🛡️', title: 'Secure Access', desc: 'End-to-end encryption' },
            { icon: '🎯', title: 'Zero Config', desc: 'Ready out of the box' }
          ].map((item, i) => (
            <motion.div
              key={i}
              style={{
                background: 'rgba(57, 255, 20, 0.03)',
                border: '1px solid rgba(57, 255, 20, 0.1)',
                borderRadius: '8px',
                padding: '20px',
                textAlign: 'center'
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
              whileHover={{ 
                y: -5,
                borderColor: 'rgba(57, 255, 20, 0.3)',
                boxShadow: '0 10px 30px rgba(57, 255, 20, 0.1)',
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              <motion.div 
                style={{ fontSize: '32px', marginBottom: '12px' }}
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                {item.icon}
              </motion.div>
              <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '6px' }}>
                {item.title}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {item.desc}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}

export default function LandingPage({ onLaunch, authComponents }) {
  return (
    <div className="cg-root">
      <Navbar onLaunch={onLaunch} authComponents={authComponents} />
      <Hero onLaunch={onLaunch} authComponents={authComponents} />
      <Features />
      <LaunchCommand onLaunch={onLaunch} />
      <MissionControl />
      <Stats />
      <CTA onLaunch={onLaunch} />
      <Footer />
      <FloatingAIBot />
    </div>
  )
}
