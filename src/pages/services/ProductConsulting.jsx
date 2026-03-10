import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ProductConsulting() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/services/all">Services</Link>
            <span>/</span>
            <span>Product Consulting</span>
          </div>
          <h1 className="page-header__title">Product Consulting</h1>
          <p className="page-header__description">
            Transform your vision into a market-ready product with strategic guidance. Our product consultants combine deep market knowledge with technical expertise to guide you through every stage of product development.
          </p>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Capabilities</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">Market Analysis</h3>
              <p className="capability-card__text">
                In-depth market research, competitive analysis, and customer discovery to validate your product idea and identify opportunities.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Product Strategy</h3>
              <p className="capability-card__text">
                Define clear product vision, positioning, and differentiation strategies that resonate with your target market.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">UX Research</h3>
              <p className="capability-card__text">
                User interviews, usability testing, and experience design to ensure your product solves real problems for real users.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Technical Feasibility</h3>
              <p className="capability-card__text">
                Architecture planning, technology stack selection, and scalability assessment for your product vision.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Go-to-Market Planning</h3>
              <p className="capability-card__text">
                Develop launch strategies, pricing models, and marketing approaches that drive adoption and growth.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Product Roadmapping</h3>
              <p className="capability-card__text">
                Create prioritized roadmaps with clear milestones, feature prioritization, and resource planning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Our Process</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="process-step__number">1</div>
              <div>
                <h3 className="process-step__title">
                  Discovery & Validation
                  <span className="process-step__badge">2-3 weeks</span>
                </h3>
                <p className="process-step__text">
                  We start by understanding your vision, target market, and business goals. Through customer interviews and market research, we validate assumptions and identify key insights.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">2</div>
              <div>
                <h3 className="process-step__title">
                  Strategy Development
                  <span className="process-step__badge">3-4 weeks</span>
                </h3>
                <p className="process-step__text">
                  Develop comprehensive product strategy including positioning, features, pricing, and go-to-market plan. We create detailed roadmaps aligned with business objectives.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">3</div>
              <div>
                <h3 className="process-step__title">
                  Design & Prototyping
                  <span className="process-step__badge">2-3 weeks</span>
                </h3>
                <p className="process-step__text">
                  Create wireframes, prototypes, and user flows. Conduct user testing to validate design decisions and iterate based on feedback.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">4</div>
              <div>
                <h3 className="process-step__title">
                  Launch Readiness
                  <span className="process-step__badge">2 weeks</span>
                </h3>
                <p className="process-step__text">
                  Prepare for launch with marketing collateral, sales messaging, and customer onboarding plans. We ensure your team is equipped to execute.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to transform your vision?</h2>
          <p className="cta-section__text">
            Let's work together to create a market-ready product that drives real impact.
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
