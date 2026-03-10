import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand Section */}
          <div className="footer__column footer__brand">
            <Link to="/" className="navbar__logo" style={{ marginBottom: '16px' }}>
              <div className="navbar__logo-icon">
                <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="18" cy="18" r="16" fill="currentColor" stroke="currentColor" strokeWidth="1"/>
                  <text x="50%" y="50%" textAnchor="middle" dy=".3em" fontSize="18" fontWeight="700" fill="white" fontFamily="var(--font-sans)">n</text>
                </svg>
              </div>
              <span className="navbar__logo-text">INNOVLOGIC</span>
            </Link>
            <p>
              Delivering innovation that drives impact across industries worldwide.
            </p>
            <div className="footer__social">
              <a
                href="https://linkedin.com/company/innovlogic"
                className="footer__social a"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                in
              </a>
              <a
                href="https://twitter.com/innovlogic"
                className="footer__social a"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                title="Twitter"
              >
                𝕏
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="footer__column">
            <h4>SERVICES</h4>
            <ul>
              <li>
                <Link to="/services/product-consulting">Product Consulting</Link>
              </li>
              <li>
                <Link to="/services/rapid-prototyping">Rapid Prototyping</Link>
              </li>
              <li>
                <Link to="/services/agile-development">Agile Development</Link>
              </li>
              <li>
                <Link to="/services/ai-analytics">AI & Analytics</Link>
              </li>
              <li>
                <Link to="/services/generative-ai">Generative AI</Link>
              </li>
              <li>
                <Link to="/services/ehr-integration">EHR Integration</Link>
              </li>
            </ul>
          </div>

          {/* Industries Column */}
          <div className="footer__column">
            <h4>INDUSTRIES</h4>
            <ul>
              <li>
                <Link to="/industries/healthcare">Healthcare</Link>
              </li>
              <li>
                <Link to="/industries/financial-services">Financial Services</Link>
              </li>
              <li>
                <Link to="/industries/technology">Technology</Link>
              </li>
              <li>
                <Link to="/industries/energy">Energy</Link>
              </li>
              <li>
                <Link to="/industries/government">Government</Link>
              </li>
              <li>
                <Link to="/industries/consumer">Consumer</Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="footer__column">
            <h4>COMPANY</h4>
            <ul>
              <li>
                <Link to="/about">Who we are</Link>
              </li>
              <li>
                <Link to="/philosophy">Our philosophy</Link>
              </li>
              <li>
                <Link to="/team">Team</Link>
              </li>
              <li>
                <Link to="/careers">Careers</Link>
              </li>
              <li>
                <Link to="/insights">Insights</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer__bottom">
          <p>© 2026 Innovlogic. All rights reserved.</p>
          <div className="footer__legal">
            <Link to="/privacy">Privacy Policy</Link>
            <span> | </span>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
