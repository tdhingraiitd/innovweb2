import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function WhoWeAre() {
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
            <span>Who We Are</span>
          </div>
          <h1 className="page-header__title">Who We Are</h1>
          <p className="page-header__description">
            Innovlogic is a technology consulting and product development company dedicated to delivering innovation that drives impact.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Story</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">Founded on Expertise</h3>
              <p className="capability-card__text">
                Innovlogic was founded by technology leaders with decades of experience building and scaling products across healthcare, finance, technology, and other industries.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Driven by Results</h3>
              <p className="capability-card__text">
                We measure success by the impact we create for our clients. Our portfolio includes products generating over $140M in annual revenue.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Passionate About Innovation</h3>
              <p className="capability-card__text">
                We stay at the cutting edge of technology, constantly exploring new tools and approaches to solve tomorrow's problems today.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Our Mission</h2>
          <p className="section-subtitle" style={{ marginBottom: '40px', textAlign: 'center', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
            To deliver innovation that drives impact. We partner with ambitious organizations to build world-class products and solutions that transform industries and create lasting value.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">Excellence</h3>
              <p className="capability-card__text">
                We commit to the highest standards in everything we do, from code quality to customer service.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Partnership</h3>
              <p className="capability-card__text">
                We view our clients as partners, deeply invested in their success and outcomes.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Innovation</h3>
              <p className="capability-card__text">
                We embrace new ideas and technologies that create competitive advantages for our clients.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Integrity</h3>
              <p className="capability-card__text">
                We operate with transparency and honesty in all our relationships and dealings.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Impact</h3>
              <p className="capability-card__text">
                We measure success by the measurable impact and value we create for our clients.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Continuous Learning</h3>
              <p className="capability-card__text">
                We invest in our team's growth and development through training, mentorship, and exposure to diverse challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Let's work together</h2>
          <p className="cta-section__text">
            Learn more about how Innovlogic can help drive innovation for your organization.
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
