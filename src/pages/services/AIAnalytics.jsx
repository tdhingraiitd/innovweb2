import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function AIAnalytics() {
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
            <span>AI & Analytics</span>
          </div>
          <h1 className="page-header__title">AI & Analytics</h1>
          <p className="page-header__description">
            Unlock insights from your data with machine learning and analytics. Transform raw data into actionable intelligence that drives business decisions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Capabilities</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">Machine Learning</h3>
              <p className="capability-card__text">
                Build and deploy custom ML models for classification, regression, clustering, and anomaly detection.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Predictive Analytics</h3>
              <p className="capability-card__text">
                Forecast future trends and outcomes to drive proactive decision-making and strategy.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Data Engineering</h3>
              <p className="capability-card__text">
                Design and build robust data pipelines for ingestion, processing, and analysis at scale.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Computer Vision</h3>
              <p className="capability-card__text">
                Image recognition, object detection, and visual understanding for intelligent applications.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Natural Language Processing</h3>
              <p className="capability-card__text">
                Text analysis, sentiment analysis, and language understanding for customer insights.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Business Intelligence</h3>
              <p className="capability-card__text">
                Create dashboards and reports that visualize key metrics and drive data-driven culture.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Our Approach</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="process-step__number">1</div>
              <div>
                <h3 className="process-step__title">
                  Data Assessment
                  <span className="process-step__badge">1-2 weeks</span>
                </h3>
                <p className="process-step__text">
                  Evaluate your data sources, quality, and availability. Identify high-impact use cases and define success metrics.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">2</div>
              <div>
                <h3 className="process-step__title">
                  Data Preparation
                  <span className="process-step__badge">2-4 weeks</span>
                </h3>
                <p className="process-step__text">
                  Clean, normalize, and prepare data for analysis. Build data pipelines and establish governance.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">3</div>
              <div>
                <h3 className="process-step__title">
                  Model Development
                  <span className="process-step__badge">3-6 weeks</span>
                </h3>
                <p className="process-step__text">
                  Build and train ML models, validate performance, and optimize for production deployment.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">4</div>
              <div>
                <h3 className="process-step__title">
                  Deployment & Monitoring
                  <span className="process-step__badge">2-3 weeks</span>
                </h3>
                <p className="process-step__text">
                  Deploy models to production, monitor performance, and set up continuous improvement processes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to leverage AI & Analytics?</h2>
          <p className="cta-section__text">
            Let's turn your data into competitive advantage with machine learning and analytics.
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
