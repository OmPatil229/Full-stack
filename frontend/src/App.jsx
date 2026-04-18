import { useState, useEffect } from 'react'
import './index.css'
import heroImg from './assets/hero-bg.png'

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking...')

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then(res => res.json())
      .then(data => setBackendStatus(data.message))
      .catch(() => setBackendStatus('Backend Offline'))
  }, [])

  return (
    <div className="app">
      <nav className="container">
        <div className="navbar">
          <div className="logo">FullStack.ai</div>
          <div className="nav-links">
            <button className="btn-primary">Get Started</button>
          </div>
        </div>
      </nav>

      <main className="container">
        <header className="hero">
          <div className="hero-content">
            <h1>Build Smarter with <br />FullStack Vite {`+`} PNPM</h1>
            <p>
              The ultimate monorepo starter kit for modern web development. 
              Equipped with Vite, React, and a high-performance Express backend.
            </p>
            <div className="status-badge" style={{ 
              marginBottom: '2rem', 
              display: 'inline-block',
              padding: '0.5rem 1rem',
              borderRadius: '2rem',
              background: 'var(--glass)',
              border: '1px solid var(--glass-border)',
              fontSize: '0.875rem'
            }}>
              Backend Status: <span style={{ color: backendStatus === 'Backend Offline' ? '#ef4444' : '#22c55e', fontWeight: 'bold' }}>{backendStatus}</span>
            </div>
            <br />
            <a href="#features" className="btn-primary">Explore Features</a>
          </div>
          <img src={heroImg} alt="Hero illustration" className="hero-image" />
        </header>

        <section id="features" className="card-grid">
          <div className="feature-card">
            <h3>🌩️ Vite Speed</h3>
            <p>Experience lightning fast HMR and optimized builds for the best developer experience.</p>
          </div>
          <div className="feature-card">
            <h3>📦 PNPM Workspaces</h3>
            <p>Efficient dependency management with a shared storage for all your packages.</p>
          </div>
          <div className="feature-card">
            <h3>🚀 Express Backend</h3>
            <p>A robust Node.js backend foundation ready for your API development.</p>
          </div>
        </section>
      </main>

      <footer className="container" style={{ padding: '4rem 0', textAlign: 'center', color: 'var(--text-muted)' }}>
        <p>&copy; 2026 FullStack.ai. Built with precision.</p>
      </footer>
    </div>
  )
}

export default App
