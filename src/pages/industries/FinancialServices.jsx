import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function FinancialServices() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/industries/all">Industries</Link>
            <span>/</span>
            <span>Financial Services</span>
          </div>
          <h1 className="page-header__title">Financial Services</h1>
          <p className="page-header__description">
            From payment systems to lending platforms and RegTech solutions, we build secure, compliant financial technology.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Financial Solutions We Deliver</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">Payment Systems</h3>
              <p className="capability-card__text">
                Build payment platforms with PCI-DSS compliance, fraud detection, and multi-currency support.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Lending Platforms</h3>
              <p className="capability-card__text">
                Develop loan origination systems with underwriting automation and credit decisioning.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">RegTech Solutions</h3>
              <p className="capability-card__text">
                Automate compliance, reporting, and regulatory requirements for financial institutions.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Trading & Analytics</h3>
              <p className="capability-card__text">
                Build real-time trading platforms and analytics dashboards for financial markets.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Digital Banking</h3>
              <p className="capability-card__text">
                Create mobile and web banking platforms with account management and fund transfers.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Security & Compliance</h3>
              <p className="capability-card__text">
                Enterprise-grade security with SOC 2, ISO 27001, and regulatory compliance built in.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to build fintech solutions?</h2>
          <p className="cta-section__text">
            Let's create secure, compliant financial technology that transforms the industry.
          </p>
          <div className="hero__actions">
            <button className="btn btn--primary">
              Let's get started
              <span className="btn-arrow">→</span>
            </button>
            <button className="btn btn--outline">Schedule a Call</button>
          </div>
        </div>
      </section>
    </div>
  );
}
