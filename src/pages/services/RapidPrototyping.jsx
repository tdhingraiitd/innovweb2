import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function RapidPrototyping() {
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
            <span>Rapid Prototyping</span>
          </div>
          <h1 className="page-header__title">Rapid Prototyping</h1>
          <p className="page-header__description">
            Validate ideas quickly with functional prototypes and user testing. Get from concept to validated prototype in weeks, not months.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Capabilities</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">MVP Development</h3>
              <p className="capability-card__text">
                Build minimum viable products that showcase core functionality and validate market demand with real users.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Design Sprints</h3>
              <p className="capability-card__text">
                Structured 5-day sprints to rapidly develop and test solutions to critical problems.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">User Testing</h3>
              <p className="capability-card__text">
                Conduct rapid user testing cycles to gather feedback and validate design decisions early and often.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Iterative Design</h3>
              <p className="capability-card__text">
                Rapid design iterations based on user feedback, continuously improving the user experience.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Technical Architecture</h3>
              <p className="capability-card__text">
                Design scalable technical foundations that support rapid iterations without technical debt.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Proof of Concept</h3>
              <p className="capability-card__text">
                Validate technical feasibility of innovative ideas with minimal investment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Our Process</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="process-step__number">1</div>
              <div>
                <h3 className="process-step__title">
                  Ideation & Planning
                  <span className="process-step__badge">1 week</span>
                </h3>
                <p className="process-step__text">
                  Define MVP scope, user stories, and feature prioritization. Plan the sprint and identify success metrics.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">2</div>
              <div>
                <h3 className="process-step__title">
                  Design & Development
                  <span className="process-step__badge">2-3 weeks</span>
                </h3>
                <p className="process-step__text">
                  Build functional prototypes with real data and interactions. Focus on core functionality over perfection.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">3</div>
              <div>
                <h3 className="process-step__title">
                  Testing & Feedback
                  <span className="process-step__badge">1-2 weeks</span>
                </h3>
                <p className="process-step__text">
                  Conduct user testing sessions, gather feedback, and identify key insights for iteration.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">4</div>
              <div>
                <h3 className="process-step__title">
                  Iteration & Refinement
                  <span className="process-step__badge">1-2 weeks</span>
                </h3>
                <p className="process-step__text">
                  Refine based on feedback, prepare handoff documentation, and plan next phase development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Validate your idea fast</h2>
          <p className="cta-section__text">
            Get to market quickly with prototypes that prove your concept works.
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
