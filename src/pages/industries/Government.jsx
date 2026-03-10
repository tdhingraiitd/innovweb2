import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Government() {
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
            <span>Government & Public Services</span>
          </div>
          <h1 className="page-header__title">Government & Public Services</h1>
          <p className="page-header__description">
            Build digital solutions for government agencies that meet security, compliance, and accessibility requirements.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Public Sector Solutions We Deliver</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">Citizen Portals</h3>
              <p className="capability-card__text">
                Build user-friendly portals for citizens to access services, permits, and information.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Case Management</h3>
              <p className="capability-card__text">
                Streamline case handling, tracking, and reporting for government agencies.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Data Integration</h3>
              <p className="capability-card__text">
                Connect disparate systems and databases for unified data access and reporting.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Security & Compliance</h3>
              <p className="capability-card__text">
                Meet FedRAMP, Section 508, and government security requirements.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Public Records Management</h3>
              <p className="capability-card__text">
                Manage and provide access to public records with proper retention policies.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Accessibility & Inclusion</h3>
              <p className="capability-card__text">
                Ensure WCAG compliance and accessibility for all citizens.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to modernize government services?</h2>
          <p className="cta-section__text">
            Let's build secure, compliant digital solutions for the public sector.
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
