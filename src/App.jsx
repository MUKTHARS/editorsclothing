import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Scissors, Droplet, Zap } from 'lucide-react';
import './index.css';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Scroll effect removed to fix mobile layout issues

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  };

  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-logo">
          <img src="/assets/logo.png" alt="Editor's Clothing Logo" style={{ height: '40px', objectFit: 'contain' }} />
        </div>
        
        <div className="nav-links">
          <a href="#" className="nav-link">Home</a>
          <a href="#collection" className="nav-link">Collection</a>
          <a href="#custom" className="nav-link">Custom Stickering</a>
          <a href="#about" className="nav-link">About</a>
        </div>

        <button className="hamburger" onClick={toggleMenu} aria-label="Menu">
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <a href="#" className="mobile-link" onClick={toggleMenu}>Home</a>
        <a href="#collection" className="mobile-link" onClick={toggleMenu}>Collection</a>
        <a href="#custom" className="mobile-link" onClick={toggleMenu}>Stickering</a>
        <a href="#about" className="mobile-link" onClick={toggleMenu}>About</a>
      </div>

      {/* Hero Section */}
      <section className="hero" style={{ marginTop: '88px', height: 'calc(100vh - 88px)' }}>
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2 className="hero-subtitle animate-fade-in-down">Premium Custom Wear</h2>
          <h1 className="title-huge animate-scale-up">Define Your<br/>Canvas</h1>
          <a href="#custom" className="btn-primary animate-fade-in-up">Start Personalizing</a>
        </div>
      </section>

      {/* Static Collection Section */}
      <section id="collection" style={{ padding: '2rem 5% 4rem', backgroundColor: 'var(--primary-dark)', textAlign: 'center' }}>
        <h2 className="title-section" style={{ marginBottom: '3rem' }}>The Perfect Fit.</h2>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          
          <div style={{ borderRadius: '20px', overflow: 'hidden', backgroundColor: 'var(--secondary-dark)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <img src="/assets/fit1.png" alt="Midnight Series" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', fontFamily: 'Outfit', color: 'var(--text-primary)' }}>Midnight Series</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Neon-lit cyberpunk aesthetic for the urban explorer.</p>
            </div>
          </div>

          <div style={{ borderRadius: '20px', overflow: 'hidden', backgroundColor: 'var(--secondary-dark)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <img src="/assets/fit2.png" alt="Minimalist Core" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', fontFamily: 'Outfit', color: 'var(--text-primary)' }}>Minimalist Core</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Pristine white fabric with dramatic soft lighting.</p>
            </div>
          </div>

          <div style={{ borderRadius: '20px', overflow: 'hidden', backgroundColor: 'var(--secondary-dark)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <img src="/assets/vibrant_red.png" alt="Vibrant Custom" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', fontFamily: 'Outfit', color: 'var(--text-primary)' }}>Vibrant Custom</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Stand out with our dynamic custom red collection.</p>
            </div>
          </div>

          <div style={{ borderRadius: '20px', overflow: 'hidden', backgroundColor: 'var(--secondary-dark)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <img src="/assets/fit4.png" alt="Luxury Details" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', fontFamily: 'Outfit', color: 'var(--text-primary)' }}>Luxury Details</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Intricate heat-pressed graphics on premium black fabric.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section id="custom" className="features-section">
        <div style={{ textAlign: 'center' }}>
          <h2 className="title-section">Custom Stickering</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Elevate your wardrobe with our premium heat-pressed stickering. Design your own narrative.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem', marginTop: '5rem', maxWidth: '1000px', margin: '5rem auto 0', textAlign: 'left' }}>
          
          {/* Row 1 */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '3rem' }}>
            <div style={{ flex: '1 1 400px' }}>
              <img src="/assets/tshirt1.png" alt="Precision Cut" style={{ width: '100%', borderRadius: '20px', objectFit: 'cover', height: '400px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }} />
            </div>
            <div style={{ flex: '1 1 400px' }}>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'Outfit', color: 'var(--accent)' }}>01. Precision Cut</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.8' }}>Our vinyl is cut with laser precision to ensure your designs look sharp, crisp, and flawlessly integrated into the fabric.</p>
            </div>
          </div>

          {/* Row 2 */}
          <div style={{ display: 'flex', flexWrap: 'wrap-reverse', alignItems: 'center', gap: '3rem' }}>
            <div style={{ flex: '1 1 400px' }}>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'Outfit', color: 'var(--accent)' }}>02. Wash Resistant</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.8' }}>Engineered to withstand hundreds of washes without peeling or fading. Your art stays vibrant.</p>
            </div>
            <div style={{ flex: '1 1 400px' }}>
              <img src="/assets/tshirt2.png" alt="Wash Resistant" style={{ width: '100%', borderRadius: '20px', objectFit: 'cover', height: '400px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }} />
            </div>
          </div>

          {/* Row 3 */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '3rem' }}>
            <div style={{ flex: '1 1 400px' }}>
              <img src="/assets/fast_app.png" alt="Fast Application" style={{ width: '100%', borderRadius: '20px', objectFit: 'cover', height: '400px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }} />
            </div>
            <div style={{ flex: '1 1 400px' }}>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'Outfit', color: 'var(--accent)' }}>03. Fast Application</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.8' }}>Using state-of-the-art heat press technology, we apply your stickers seamlessly in seconds.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer id="about">
        <div className="footer-logo">
          <img src="/assets/logo.png" alt="Editor's Clothing Logo" style={{ height: '60px', objectFit: 'contain' }} />
        </div>
        <div className="footer-links">
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Terms of Service</a>
          <a href="#" className="footer-link">Shipping & Returns</a>
          <a href="#" className="footer-link">Contact Us</a>
        </div>
        <div className="copyright">
          &copy; {new Date().getFullYear()} Editor's Clothing. All rights reserved.
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/919843194641" 
        target="_blank" 
        rel="noopener noreferrer"
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          backgroundColor: '#25D366',
          color: 'white',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 14px rgba(0,0,0,0.4)',
          zIndex: 1000,
          cursor: 'pointer'
        }}
        aria-label="Chat on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" width="35" height="35">
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 414.7c-33.1 0-65.5-8.9-94-25.7l-6.7-4-69.8 18.3L72 334.3l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-2.1-3.6 2.1-3.2 7.6-14 2.7-5.1 1.4-9.7-.9-12.5-2.3-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
        </svg>
      </a>
    </>
  );
}

export default App;
