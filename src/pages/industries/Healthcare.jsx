import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Healthcare() {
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
            <span>Healthcare & Life Sciences</span>
          </div>
          <h1 className="page-header__title">Healthcare & Life Sciences</h1>
          <p className="page-header__description">
            From EMR platforms to AI-powered diagnostics, we build HIPAA-compliant solutions that improve patient outcomes and operational efficiency.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Healthcare Solutions We Deliver</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">EHR & EMR Systems</h3>
              <p className="capability-card__text">
                Build modern electronic health record systems with HIPAA compliance and HL7/FHIR interoperability.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Telemedicine Platforms</h3>
              <p className="capability-card__text">
                Develop secure video consultation platforms connecting patients with healthcare providers.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Patient Management</h3>
              <p className="capability-card__text">
                Streamline patient engagement, scheduling, and care coordination workflows.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Clinical Decision Support</h3>
              <p className="capability-card__text">
                AI-powered systems that assist clinicians with diagnosis and treatment recommendations.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Medical Data Analytics</h3>
              <p className="capability-card__text">
                Derive insights from healthcare data to improve outcomes and reduce costs.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Regulatory Compliance</h3>
              <p className="capability-card__text">
                Build solutions that meet HIPAA, HITECH, and other healthcare regulations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to transform healthcare?</h2>
          <p className="cta-section__text">
            Let's build innovative healthcare solutions that improve patient outcomes.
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
