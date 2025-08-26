import { useNavigate, useLocation } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()

  const scrollToSection = (sectionId) => {
    if (location.pathname === '/') {
      // If we're on the homepage, scroll to the section
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        })
      }
    } else {
      // If we're on another page, navigate to homepage and then scroll
      navigate('/')
      // Use setTimeout to ensure navigation completes before scrolling
      setTimeout(() => {
        const element = document.getElementById(sectionId)
        if (element) {
          element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          })
        }
      }, 100)
    }
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand" aria-label="DocAI" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M7 8h10M7 12h6M7 16h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          DocAI
        </div>
        <nav className="nav" aria-label="Primary">
          <button 
            className="nav-link-btn" 
            onClick={() => scrollToSection('features')}
          >
            Features
          </button>
          <button 
            className="nav-link-btn" 
            onClick={() => scrollToSection('about')}
          >
            About
          </button>
          <button 
            className="nav-link-btn" 
            onClick={() => scrollToSection('contact')}
          >
            Contact
          </button>
          <div className="nav-auth-buttons">
            <button
              className="nav-login-btn"
              onClick={() => navigate('/login')}
            >
              Login
            </button>
            <button
              className="nav-signup-btn"
              onClick={() => navigate('/signup')}
            >
              Sign Up
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
