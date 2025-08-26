import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

function Hero({ onStartStudying, onViewFiles }) {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ marginBottom: '24px' }}>
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--color-accent)', marginBottom: '24px' }}>
              <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M7 8h10M7 12h6M7 16h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M12 2v6m0 0l-3-3m3 3l3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 style={{ fontSize: '56px', lineHeight: '1.1', marginBottom: '24px', background: 'linear-gradient(135deg, var(--color-text) 0%, var(--color-accent) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Turn Your Documents Into Insights
          </h1>
          <p className="muted" style={{ fontSize: '20px', lineHeight: '1.6', marginBottom: '40px', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
            Upload a PDF or PPT and let AI summarize, generate questions, suggest videos, and more. 
            Transform your study materials into powerful learning tools.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn" onClick={onStartStudying} style={{ fontSize: '18px', padding: '18px 32px', minWidth: '200px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 16V8M12 8l-3 3M12 8l3 3" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M20 16v1a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-1" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
              Start Studying Now
            </button>
            <button 
              className="btn secondary" 
              onClick={onViewFiles} 
              style={{ fontSize: '18px', padding: '18px 32px', minWidth: '200px' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2"/>
                <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2"/>
                <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2"/>
                <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2"/>
              </svg>
              View My Files
            </button>
          </div>
          <p style={{ marginTop: '16px', fontSize: '14px', color: 'var(--color-muted)' }}>
            Free • No registration required • Supports PDF & PowerPoint
          </p>
        </div>
      </div>
    </section>
  )
}

function Features() {
  const items = [
    { 
      title: 'Summarize PDFs', 
      desc: 'Get concise, high-quality summaries of long documents with key insights highlighted.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2"/>
          <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2"/>
          <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2"/>
          <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
    { 
      title: 'Generate Questions', 
      desc: 'Create study questions or interview prompts instantly to test your understanding.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    },
    { 
      title: 'Suggest YouTube Videos', 
      desc: 'Discover relevant videos to deepen understanding and explore related topics.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <polygon points="5,3 19,12 5,21 5,3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    { 
      title: 'Other AI Insights', 
      desc: 'Extract key points, action items, and generate comprehensive study materials.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M21 12c-1 0-2-1-2-2s1-2 2-2 2 1 2 2-1 2-2 2z" stroke="currentColor" strokeWidth="2"/>
          <path d="M3 12c1 0 2-1 2-2s-1-2-2-2-2 1-2 2 1 2 2 2z" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 3c0 1-1 2-2 2s-2-1-2-2 1-2 2-2 2 1 2 2z" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 21c0-1 1-2 2-2s2 1 2 2-1 2-2 2-2-1-2-2z" stroke="currentColor" strokeWidth="2"/>
        </svg>
      )
    },
  ]
  return (
    <section id="features" className="features">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{ fontSize: '36px', marginBottom: '16px', fontWeight: '700' }}>Powerful AI Features</h2>
          <p className="muted" style={{ fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
            Everything you need to transform your documents into comprehensive study materials
          </p>
        </div>
        <div className="features-grid">
          {items.map((f) => (
            <div key={f.title} className="card feature-card" style={{ padding: '32px 24px', textAlign: 'center', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}>
              <div style={{ color: 'var(--color-accent)', marginBottom: '20px' }}>
                {f.icon}
              </div>
              <h3 style={{ margin: '0 0 12px 0', fontSize: '20px', fontWeight: '600' }}>{f.title}</h3>
              <p className="muted" style={{ margin: 0, lineHeight: '1.6' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <span>© {new Date().getFullYear()} DocAI</span>
        <span className="muted">
          <a href="#contact">Contact</a> ·
          <a href="https://twitter.com" target="_blank" rel="noreferrer" style={{ marginLeft: 8 }}>Twitter</a> ·
          <a href="https://github.com" target="_blank" rel="noreferrer" style={{ marginLeft: 8 }}>GitHub</a>
        </span>
      </div>
    </footer>
  )
}

export default function Home() {
  const navigate = useNavigate()

  const handleStartStudying = () => {
    navigate('/upload')
  }

  const handleViewFiles = () => {
    navigate('/files')
  }

  return (
    <div>
      <Navbar />
      <Hero onStartStudying={handleStartStudying} onViewFiles={handleViewFiles} />
      <Features />
      <section id="about" className="container" style={{ padding: '64px 0 32px' }}>
        <div className="card" style={{ padding: '40px', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <h3 style={{ marginTop: 0, fontSize: '28px', marginBottom: '16px' }}>About DocAI</h3>
          <p className="muted" style={{ fontSize: '18px', lineHeight: '1.6', marginBottom: '24px' }}>
            DocAI helps you turn documents into insights with clean, modern AI tooling. 
            Our advanced algorithms analyze your content and provide comprehensive study materials.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--color-muted)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Secure & Private
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--color-muted)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Instant Results
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--color-muted)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              No Registration
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="container" style={{ paddingBottom: '64px' }}>
        <div className="card" style={{ padding: '40px', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <h3 style={{ marginTop: 0, fontSize: '28px', marginBottom: '16px' }}>Get in Touch</h3>
          <p className="muted" style={{ fontSize: '18px', lineHeight: '1.6', marginBottom: '24px' }}>
            Have questions or suggestions? We'd love to hear from you.
          </p>
          <a href="mailto:contact@docai.app" className="btn" style={{ textDecoration: 'none' }}>
            contact@docai.app
          </a>
        </div>
      </section>
      <Footer />
    </div>
  )
}
