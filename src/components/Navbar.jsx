import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const closeDropdown = () => setOpenDropdown(null);

  const handleDropdownMouseEnter = (name) => setOpenDropdown(name);
  const handleDropdownMouseLeave = () => setOpenDropdown(null);

  return (
    <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo" onClick={closeDropdown}>
          <div className="navbar__logo-icon">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="18" cy="18" r="16" fill="currentColor" stroke="currentColor" strokeWidth="1"/>
              <text x="50%" y="50%" textAnchor="middle" dy=".3em" fontSize="18" fontWeight="700" fill="white" fontFamily="var(--font-sans)">n</text>
            </svg>
          </div>
          <span className="navbar__logo-text">INNOVLOGIC</span>
        </Link>

        {/* Navigation Menu */}
        <ul className="navbar__nav">
          {/* Home */}
          <li className="navbar__item">
            <Link
              to="/"
              className={`navbar__link ${isActive('/') ? 'navbar__link--active' : ''}`}
              onClick={closeDropdown}
            >
              Home
            </Link>
          </li>

          {/* Services Dropdown */}
          <li
            className="navbar__item"
            onMouseEnter={() => handleDropdownMouseEnter('services')}
            onMouseLeave={handleDropdownMouseLeave}
          >
            <button className="navbar__link">
              Services
              <span className="navbar__dropdown-icon">▼</span>
            </button>
            {openDropdown === 'services' && (
              <div className="navbar__dropdown">
                <Link to="/services/product-consulting" className="navbar__link--sub">
                  Product Consulting
                </Link>
                <Link to="/services/rapid-prototyping" className="navbar__link--sub">
                  Rapid Prototyping
                </Link>
                <Link to="/services/agile-development" className="navbar__link--sub">
                  Agile Development
                </Link>
                <Link to="/services/ai-analytics" className="navbar__link--sub">
                  AI & Analytics
                </Link>
                <Link to="/services/generative-ai" className="navbar__link--sub">
                  Generative AI
                </Link>
                <Link to="/services/ehr-integration" className="navbar__link--sub">
                  EHR Integration
                </Link>
                <div style={{ borderTop: '1px solid var(--color-border-light)', marginTop: '8px', paddingTop: '8px' }}>
                  <Link to="/services" className="navbar__link--sub navbar__link--bold">
                    All Services →
                  </Link>
                </div>
              </div>
            )}
          </li>

          {/* Industries Mega Dropdown */}
          <li
            className="navbar__item"
            onMouseEnter={() => handleDropdownMouseEnter('industries')}
            onMouseLeave={handleDropdownMouseLeave}
          >
            <button className="navbar__link">
              Industries
              <span className="navbar__dropdown-icon">▼</span>
            </button>
            {openDropdown === 'industries' && (
              <div className="navbar__dropdown navbar__dropdown--mega">
                {/* Column 1: Consumer */}
                <div>
                  <div className="navbar__dropdown-group-title">CONSUMER</div>
                  <Link to="/industries/ecommerce-retail" className="navbar__link--sub">
                    E-commerce & Retail Tech
                  </Link>
                  <Link to="/industries/consumer-apps" className="navbar__link--sub">
                    Consumer Apps
                  </Link>
                  <Link to="/industries/d2c-marketplaces" className="navbar__link--sub">
                    D2C & Marketplaces
                  </Link>
                </div>

                {/* Column 2: Energy, Financial, Government */}
                <div>
                  <div className="navbar__dropdown-group-title">ENERGY RESOURCES & INDUSTRIALS</div>
                  <Link to="/industries/industrial-construction" className="navbar__link--sub">
                    Industrial Products & Construction
                  </Link>
                  <Link to="/industries/power-utilities" className="navbar__link--sub">
                    Power Utilities & Renewables
                  </Link>
                  <Link to="/industries/energy-chemicals" className="navbar__link--sub">
                    Energy & Chemicals
                  </Link>

                  <div className="navbar__dropdown-group-title" style={{ marginTop: '16px' }}>FINANCIAL SERVICES</div>
                  <Link to="/industries/banking-capital" className="navbar__link--sub">
                    Banking & Capital Markets
                  </Link>
                  <Link to="/industries/insurance" className="navbar__link--sub">
                    Insurance
                  </Link>
                  <Link to="/industries/ui-ux-design" className="navbar__link--sub">
                    UI/UX Design
                  </Link>
                </div>

                {/* Column 3: Healthcare, Tech, Government */}
                <div>
                  <div className="navbar__dropdown-group-title">GOVERNMENT & PUBLIC SERVICES</div>
                  <Link to="/industries/defense-security" className="navbar__link--sub">
                    Defense Security & Justice
                  </Link>
                  <Link to="/industries/federal-health" className="navbar__link--sub">
                    Federal Health
                  </Link>
                  <Link to="/industries/state-local" className="navbar__link--sub">
                    State & Local
                  </Link>

                  <div className="navbar__dropdown-group-title" style={{ marginTop: '16px' }}>LIFE SCIENCES & HEALTH CARE</div>
                  <Link to="/industries/healthcare" className="navbar__link--sub">
                    Health Care
                  </Link>
                  <Link to="/industries/life-sciences" className="navbar__link--sub">
                    Life Sciences
                  </Link>

                  <div className="navbar__dropdown-group-title" style={{ marginTop: '16px' }}>TECHNOLOGY & TELECOMMUNICATIONS</div>
                  <Link to="/industries/technology" className="navbar__link--sub">
                    Technology
                  </Link>
                  <Link to="/industries/telecommunications" className="navbar__link--sub">
                    Telecommunications
                  </Link>
                  <Link to="/industries/media-entertainment" className="navbar__link--sub">
                    Media & Entertainment
                  </Link>
                </div>

                {/* Visual Panel */}
                <div className="navbar__dropdown-visual">
                  <p>Fresh Perspectives, Unmatched Solutions</p>
                  <Link to="/industries" className="navbar__link--bold">
                    View All →
                  </Link>
                </div>
              </div>
            )}
          </li>

          {/* About Dropdown */}
          <li
            className="navbar__item"
            onMouseEnter={() => handleDropdownMouseEnter('about')}
            onMouseLeave={handleDropdownMouseLeave}
          >
            <button className="navbar__link">
              About
              <span className="navbar__dropdown-icon">▼</span>
            </button>
            {openDropdown === 'about' && (
              <div className="navbar__dropdown">
                <Link to="/about" className="navbar__link--sub">
                  Who we are
                </Link>
                <Link to="/philosophy" className="navbar__link--sub">
                  Our philosophy
                </Link>
                <Link to="/team" className="navbar__link--sub">
                  Team
                </Link>
                <Link to="/careers" className="navbar__link--sub">
                  Careers
                </Link>
                <Link to="/success-story" className="navbar__link--sub">
                  Success story
                </Link>
              </div>
            )}
          </li>

          {/* Insights */}
          <li className="navbar__item">
            <Link
              to="/insights"
              className={`navbar__link ${isActive('/insights') ? 'navbar__link--active' : ''}`}
              onClick={closeDropdown}
            >
              Insights
            </Link>
          </li>
        </ul>

        {/* Right Actions */}
        <div className="navbar__actions">
          <button className="navbar__search-btn" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </button>

          <button className="navbar__search-btn" aria-label="Grid view">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
          </button>

          <div className="navbar__cta">
            <Link to="/contact" className="btn btn--primary">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
