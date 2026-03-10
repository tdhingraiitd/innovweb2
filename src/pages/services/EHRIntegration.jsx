import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function EHRIntegration() {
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
            <Link to="/services/all">Services</Link>
            <span>/</span>
            <span>EHR Integration</span>
          </div>
          <h1 className="page-header__title">EHR Integration</h1>
          <p className="page-header__description">
            Seamless integration with major EHR systems and healthcare platforms. Build compliant, interoperable healthcare solutions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Capabilities</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">HL7/FHIR</h3>
              <p className="capability-card__text">
                Expert implementation of HL7 v2, HL7 v3, and FHIR standards for healthcare data exchange.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Epic Integration</h3>
              <p className="capability-card__text">
                Seamless integrations with Epic EHR through APIs, web services, and proprietary protocols.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Cerner Integration</h3>
              <p className="capability-card__text">
                Connect with Cerner systems using Cerner APIs, CDS hooks, and interoperability protocols.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Interoperability</h3>
              <p className="capability-card__text">
                Build systems that work across multiple EHR vendors and healthcare platforms.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Clinical Workflows</h3>
              <p className="capability-card__text">
                Design workflows that integrate seamlessly into clinician routines and enhance patient care.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Data Migration</h3>
              <p className="capability-card__text">
                Safe, compliant migration of patient data between systems with validation and audit trails.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Our Experience</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="process-step__number">1</div>
              <div>
                <h3 className="process-step__title">
                  Assessment & Planning
                  <span className="process-step__badge">2-3 weeks</span>
                </h3>
                <p className="process-step__text">
                  Evaluate your EHR environment, data requirements, and integration goals. Develop detailed integration roadmap.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">2</div>
              <div>
                <h3 className="process-step__title">
                  Architecture & Security
                  <span className="process-step__badge">2-3 weeks</span>
                </h3>
                <p className="process-step__text">
                  Design secure, HIPAA-compliant architecture. Implement authentication, encryption, and audit logging.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">3</div>
              <div>
                <h3 className="process-step__title">
                  Integration Development
                  <span className="process-step__badge">4-8 weeks</span>
                </h3>
                <p className="process-step__text">
                  Build integration layer, APIs, and data transformations. Conduct thorough testing.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">4</div>
              <div>
                <h3 className="process-step__title">
                  Testing & Deployment
                  <span className="process-step__badge">2-4 weeks</span>
                </h3>
                <p className="process-step__text">
                  End-to-end testing, validation with EHR vendors, and production deployment with monitoring.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to integrate with EHRs?</h2>
          <p className="cta-section__text">
            Let's build compliant, interoperable healthcare solutions that drive better patient outcomes.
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
