import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function AgileDevelopment() {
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
            <span>Agile Development</span>
          </div>
          <h1 className="page-header__title">Agile Development</h1>
          <p className="page-header__description">
            Deliver quality software with iterative development and continuous integration. We combine agile methodologies with DevOps practices for rapid, reliable delivery.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Capabilities</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">Sprint Planning</h3>
              <p className="capability-card__text">
                Structured sprint planning with clear goals, user stories, and deliverables aligned to product roadmap.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Continuous Integration</h3>
              <p className="capability-card__text">
                Automated testing and deployment pipelines ensuring code quality and rapid releases.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">DevOps</h3>
              <p className="capability-card__text">
                Infrastructure automation, monitoring, and deployment practices for reliable production systems.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Code Quality</h3>
              <p className="capability-card__text">
                Code reviews, testing frameworks, and quality assurance to maintain high standards throughout development.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Team Scaling</h3>
              <p className="capability-card__text">
                Grow your engineering team with seamless onboarding, training, and knowledge transfer.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Release Management</h3>
              <p className="capability-card__text">
                Coordinated releases with monitoring, rollback procedures, and performance optimization.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Our Engagement Models</h2>
          <div className="engagement-grid">
            <div className="engagement-card">
              <h3 className="engagement-card__title">Dedicated Team</h3>
              <p className="engagement-card__text">
                Full-time engineering team working exclusively on your product, embedded within your organization.
              </p>
              <div className="engagement-card__best-for">
                <strong>Best for:</strong> Long-term projects requiring consistent development velocity.
              </div>
            </div>
            <div className="engagement-card">
              <h3 className="engagement-card__title">Augmented Team</h3>
              <p className="engagement-card__text">
                Supplement your existing team with additional engineers to accelerate development.
              </p>
              <div className="engagement-card__best-for">
                <strong>Best for:</strong> Organizations needing specific skills or capacity boosts.
              </div>
            </div>
            <div className="engagement-card">
              <h3 className="engagement-card__title">Project-Based</h3>
              <p className="engagement-card__text">
                Fixed-scope projects with defined deliverables, timeline, and budget.
              </p>
              <div className="engagement-card__best-for">
                <strong>Best for:</strong> Specific features or modules with clear requirements.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to accelerate development?</h2>
          <p className="cta-section__text">
            Let's build your product with agile practices that drive quality and speed.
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
