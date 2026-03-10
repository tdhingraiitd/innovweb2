import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function SuccessStory() {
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
            <span>Success Stories</span>
          </div>
          <h1 className="page-header__title">Featured Success Stories</h1>
          <p className="page-header__description">
            Real impact from real partnerships. See how we've helped organizations transform with innovative solutions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Case Studies</h2>
          <div className="case-studies-grid">
            <div className="case-study-card">
              <div className="case-study-card__image">🏥</div>
              <div className="case-study-card__content">
                <div className="case-study-card__tags">
                  <span className="case-study-card__tag">Healthcare</span>
                  <span className="case-study-card__tag--industry case-study-card__tag">EMR Platform</span>
                </div>
                <h3 className="case-study-card__title">Medical Practice EMR</h3>
                <p className="case-study-card__description">
                  Built modern EMR platform for aesthetic practitioners with appointment scheduling, patient records, and HIPAA compliance.
                </p>
                <div className="case-study-card__link">Read full story →</div>
              </div>
            </div>
            <div className="case-study-card">
              <div className="case-study-card__image">💰</div>
              <div className="case-study-card__content">
                <div className="case-study-card__tags">
                  <span className="case-study-card__tag">FinTech</span>
                  <span className="case-study-card__tag--industry case-study-card__tag">Digital Banking</span>
                </div>
                <h3 className="case-study-card__title">Digital Banking Platform</h3>
                <p className="case-study-card__description">
                  Scaled platform to support 500K+ users with real-time payments, account management, and fraud detection.
                </p>
                <div className="case-study-card__link">Read full story →</div>
              </div>
            </div>
            <div className="case-study-card">
              <div className="case-study-card__image">🏭</div>
              <div className="case-study-card__content">
                <div className="case-study-card__tags">
                  <span className="case-study-card__tag">Manufacturing</span>
                  <span className="case-study-card__tag--industry case-study-card__tag">IoT & Analytics</span>
                </div>
                <h3 className="case-study-card__title">Supply Chain Optimization</h3>
                <p className="case-study-card__description">
                  Reduced operational costs by 28% through IoT monitoring and predictive analytics on supply chain operations.
                </p>
                <div className="case-study-card__link">Read full story →</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Impact by the Numbers</h2>
          <div className="stats__grid">
            <div>
              <div className="stat__value">$140M+</div>
              <div className="stat__label">ARR generated for clients</div>
            </div>
            <div>
              <div className="stat__value">75+</div>
              <div className="stat__label">Products shipped</div>
            </div>
            <div>
              <div className="stat__value">15+</div>
              <div className="stat__label">Industries served</div>
            </div>
            <div>
              <div className="stat__value">92%</div>
              <div className="stat__label">Client return rate</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">What Clients Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p className="testimonial-card__quote">
                "Innovlogic transformed our vision into a market-ready product. Their expertise and dedication were exceptional from day one."
              </p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">JD</div>
                <div>
                  <div className="testimonial-card__name">John Davis</div>
                  <div className="testimonial-card__role">CEO, Healthcare Tech Startup</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-card__quote">
                "They shipped features faster than our internal team ever could. The quality was outstanding and they stayed true to deadlines."
              </p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">SR</div>
                <div>
                  <div className="testimonial-card__name">Sarah Rogers</div>
                  <div className="testimonial-card__role">VP Product, FinTech Company</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-card__quote">
                "Not just advisors—they became part of our team. Their mentorship helped us grow our technical leadership capabilities."
              </p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">MP</div>
                <div>
                  <div className="testimonial-card__name">Michael Park</div>
                  <div className="testimonial-card__role">CTO, Growth Stage Startup</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to write your success story?</h2>
          <p className="cta-section__text">
            Let's explore how Innovlogic can help drive innovation and impact for your organization.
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
