import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Energy() {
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
            <span>Energy, Resources & Industrials</span>
          </div>
          <h1 className="page-header__title">Energy, Resources & Industrials</h1>
          <p className="page-header__description">
            Transform operations with digital solutions for energy, mining, manufacturing, and industrial sectors.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Industry Solutions We Deliver</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">IoT & Sensors</h3>
              <p className="capability-card__text">
                Deploy IoT solutions for real-time monitoring of equipment, facilities, and operations.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Predictive Maintenance</h3>
              <p className="capability-card__text">
                Use ML to predict equipment failures and optimize maintenance schedules.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Supply Chain Optimization</h3>
              <p className="capability-card__text">
                Optimize logistics, procurement, and supply chain with real-time visibility.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Energy Management</h3>
              <p className="capability-card__text">
                Track and optimize energy consumption across facilities and operations.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">SCADA & Automation</h3>
              <p className="capability-card__text">
                Modernize industrial control systems and automate production processes.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Safety & Compliance</h3>
              <p className="capability-card__text">
                Implement systems for workplace safety, environmental compliance, and reporting.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to digitize operations?</h2>
          <p className="cta-section__text">
            Let's transform your energy, resources, or industrial operations with digital solutions.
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
