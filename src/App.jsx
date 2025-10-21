import './App.css'

function App() {
  const handleNavClick = (section) => {
    console.log(`Navigating to ${section}`)
    // Add your navigation logic here
  }

  const handleConsultation = () => {
    console.log('Book consultation clicked')
    // Add your consultation booking logic here
  }

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <h2>Homewood Pool Construction</h2>
          </div>
          <div className="nav-menu">
            <button className="nav-link" onClick={() => handleNavClick('home')}>
              Home
            </button>
            <button className="nav-link" onClick={() => handleNavClick('about')}>
              About
            </button>
            <button className="nav-link" onClick={() => handleNavClick('services')}>
              Services
            </button>
            <button className="nav-link" onClick={() => handleNavClick('portfolio')}>
              Project Portfolio
            </button>
            <button className="nav-link" onClick={() => handleNavClick('account')}>
              My Account
            </button>
          </div>
          <div className="nav-cta">
            <button className="consultation-btn" onClick={handleConsultation}>
              Book a Consultation
            </button>
          </div>
        </div>
      </nav>

      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Homewood Pool Construction</h1>
          <p>Your premier pool construction and landscaping specialists</p>
          <button className="hero-cta-btn" onClick={handleConsultation}>
            Get Started Today
          </button>
        </div>
      </section>

      <main className="main-content">
        <h2>Creating Dream Pools Since 1995</h2>
        <p>We specialize in custom pool construction, landscaping, and outdoor living spaces that transform your backyard into a personal oasis.</p>
      </main>
    </>
  )
}

export default App
