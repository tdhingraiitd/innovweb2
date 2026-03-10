import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Philosophy() {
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
            <Link to="/about/who-we-are">About</Link>
            <span>/</span>
            <span>Our Philosophy</span>
          </div>
          <h1 className="page-header__title">Our Philosophy</h1>
          <p className="page-header__description">
            Our guiding principles shape how we approach every project and partnership.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="philosophy-grid">
            <div>
              <h3 className="philosophy-item__title">Client-First</h3>
              <p className="philosophy-item__text">
                Your success is our success. We prioritize understanding your business goals, challenges, and vision. Every decision we make is evaluated through the lens of client value and impact.
              </p>
            </div>
            <div>
              <h3 className="philosophy-item__title">Innovation-Driven</h3>
              <p className="philosophy-item__text">
                We embrace new technologies, methodologies, and approaches that create competitive advantages. We stay current with industry trends and push boundaries to deliver cutting-edge solutions.
              </p>
            </div>
            <div>
              <h3 className="philosophy-item__title">Quality-Obsessed</h3>
              <p className="philosophy-item__text">
                Quality is not negotiable. From code architecture to user experience, we maintain the highest standards. We invest in testing, code review, and continuous improvement.
              </p>
            </div>
            <div>
              <h3 className="philosophy-item__title">Transparent Partnership</h3>
              <p className="philosophy-item__text">
                We communicate openly and honestly. You'll always know the status of your project, challenges we're facing, and recommendations we're making. No surprises, no hidden agendas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">How We Work</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="process-step__number">1</div>
              <div>
                <h3 className="process-step__title">Discovery & Understanding</h3>
                <p className="process-step__text">
                  We invest time to deeply understand your business, goals, challenges, and constraints. This foundation guides everything we do.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">2</div>
              <div>
                <h3 className="process-step__title">Collaborative Planning</h3>
                <p className="process-step__text">
                  Together, we develop a clear strategy, roadmap, and approach. You're involved in key decisions throughout.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">3</div>
              <div>
                <h3 className="process-step__title">Iterative Development</h3>
                <p className="process-step__text">
                  We work in cycles, regularly delivering progress, gathering feedback, and adjusting course as needed.
                </p>
              </div>
            </div>
            <div className="process-step">
              <div className="process-step__number">4</div>
              <div>
                <h3 className="process-step__title">Continuous Improvement</h3>
                <p className="process-step__text">
                  After launch, we monitor, optimize, and help you maximize the impact and ROI of your investment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to partner with us?</h2>
          <p className="cta-section__text">
            Let's discuss how our philosophy and approach align with your vision.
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
