import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Consumer() {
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
            <span>Consumer</span>
          </div>
          <h1 className="page-header__title">Consumer</h1>
          <p className="page-header__description">
            Build engaging consumer products and platforms that drive user adoption and retention.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Consumer Solutions We Deliver</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">Mobile-First Apps</h3>
              <p className="capability-card__text">
                Build beautiful, fast mobile applications optimized for user engagement and retention.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">E-Commerce Platforms</h3>
              <p className="capability-card__text">
                Create scalable e-commerce solutions with payment integration and inventory management.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Social & Community</h3>
              <p className="capability-card__text">
                Build community platforms with user engagement, messaging, and content sharing.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Marketplace Platforms</h3>
              <p className="capability-card__text">
                Launch peer-to-peer or B2C marketplaces with trust, payment, and review systems.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Analytics & Personalization</h3>
              <p className="capability-card__text">
                Use data and ML to personalize user experiences and drive engagement.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Growth & Monetization</h3>
              <p className="capability-card__text">
                Implement strategies for user acquisition, retention, and revenue optimization.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to build consumer products?</h2>
          <p className="cta-section__text">
            Let's create engaging consumer experiences that drive growth and loyalty.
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
