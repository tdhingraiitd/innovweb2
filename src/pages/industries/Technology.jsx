import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Technology() {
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
            <span>Technology & Telecommunications</span>
          </div>
          <h1 className="page-header__title">Technology & Telecommunications</h1>
          <p className="page-header__description">
            From SaaS platforms to infrastructure solutions, we build scalable technology products for the digital age.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Technology Solutions We Deliver</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">SaaS Platforms</h3>
              <p className="capability-card__text">
                Build multi-tenant SaaS applications with scalability, analytics, and usage tracking.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Mobile Applications</h3>
              <p className="capability-card__text">
                Develop native and cross-platform mobile apps for iOS and Android.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Cloud Infrastructure</h3>
              <p className="capability-card__text">
                Design and implement AWS, Azure, and GCP solutions for scalability and reliability.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">API Development</h3>
              <p className="capability-card__text">
                Build robust APIs and integrations connecting systems and platforms.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Data & Analytics</h3>
              <p className="capability-card__text">
                Build data pipelines and analytics platforms for real-time insights.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">DevOps & Automation</h3>
              <p className="capability-card__text">
                Implement CI/CD, infrastructure automation, and monitoring for reliable deployments.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to scale your tech?</h2>
          <p className="cta-section__text">
            Let's build technology solutions that scale globally and drive growth.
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
