import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero__inner">
            <div className="hero__content">
              <h1 className="hero__title">
                Delivering Innovation That Drives <em>Impact</em>
              </h1>
              <div className="hero__actions">
                <button className="btn btn--primary">
                  Let's get started
                  <span className="btn-arrow">→</span>
                </button>
                <button className="btn btn--outline">Schedule a Call</button>
              </div>
            </div>
            <div className="hero__image"></div>
          </div>
        </div>
      </section>

      {/* Assets Bar */}
      <section className="assets-bar">
        <div className="container">
          <div className="assets-bar__inner">
            <div className="assets-bar__label">Assets</div>
            <div className="asset-item">
              <div className="asset-item__icon asset-item__icon--chart">📊</div>
              <div>
                <div className="asset-item__text">Clients' Revenue Growth</div>
                <div className="asset-item__subtext">240% avg increase</div>
              </div>
            </div>
            <div className="asset-item">
              <div className="asset-item__icon">💬</div>
              <div>
                <div className="asset-item__text">Client Return Rate</div>
                <div className="asset-item__subtext">92% within 2 years</div>
              </div>
            </div>
            <div className="asset-item">
              <div className="asset-item__icon">🏢</div>
              <div>
                <div className="asset-item__text">Industries We've Served</div>
                <div className="asset-item__subtext">15+ sectors</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section">
        <div className="container">
          <div className="section-label">OUR SERVICES</div>
          <h2 className="section-title">Solutions designed to accelerate your growth</h2>
          <div className="services-grid">
            <Link to="/services/product-consulting" style={{ textDecoration: 'none' }}>
              <div className="service-card">
                <div className="service-card__icon">🎯</div>
                <h3 className="service-card__title">Product Consulting</h3>
                <p className="service-card__description">
                  Transform your vision into a market-ready product with strategic guidance.
                </p>
                <div className="service-card__link">Learn more →</div>
              </div>
            </Link>
            <Link to="/services/rapid-prototyping" style={{ textDecoration: 'none' }}>
              <div className="service-card">
                <div className="service-card__icon">⚡</div>
                <h3 className="service-card__title">Rapid Prototyping</h3>
                <p className="service-card__description">
                  Validate ideas quickly with functional prototypes and user testing.
                </p>
                <div className="service-card__link">Learn more →</div>
              </div>
            </Link>
            <Link to="/services/agile-development" style={{ textDecoration: 'none' }}>
              <div className="service-card">
                <div className="service-card__icon">🔄</div>
                <h3 className="service-card__title">Agile Development</h3>
                <p className="service-card__description">
                  Deliver quality software with iterative development and continuous integration.
                </p>
                <div className="service-card__link">Learn more →</div>
              </div>
            </Link>
            <Link to="/services/ai-analytics" style={{ textDecoration: 'none' }}>
              <div className="service-card">
                <div className="service-card__icon">🤖</div>
                <h3 className="service-card__title">AI & Analytics</h3>
                <p className="service-card__description">
                  Unlock insights from your data with machine learning and analytics.
                </p>
                <div className="service-card__link">Learn more →</div>
              </div>
            </Link>
            <Link to="/services/generative-ai" style={{ textDecoration: 'none' }}>
              <div className="service-card">
                <div className="service-card__icon">✨</div>
                <h3 className="service-card__title">Generative AI</h3>
                <p className="service-card__description">
                  Harness the power of large language models and AI agents.
                </p>
                <div className="service-card__link">Learn more →</div>
              </div>
            </Link>
            <Link to="/services/ehr-integration" style={{ textDecoration: 'none' }}>
              <div className="service-card">
                <div className="service-card__icon">🏥</div>
                <h3 className="service-card__title">EHR Integration</h3>
                <p className="service-card__description">
                  Seamless integration with major EHR systems and healthcare platforms.
                </p>
                <div className="service-card__link">Learn more →</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-label">SUCCESS STORIES</div>
          <h2 className="section-title">Proven results across industries</h2>
          <div className="case-studies-grid">
            <div className="case-study-card">
              <div className="case-study-card__image">🏥</div>
              <div className="case-study-card__content">
                <div className="case-study-card__tags">
                  <span className="case-study-card__tag">Healthcare</span>
                  <span className="case-study-card__tag--industry case-study-card__tag">AI Integration</span>
                </div>
                <h3 className="case-study-card__title">Medical Diagnostics Platform</h3>
                <p className="case-study-card__description">
                  Implemented AI-powered diagnostic system improving accuracy by 35%.
                </p>
                <div className="case-study-card__link">Read case study →</div>
              </div>
            </div>
            <div className="case-study-card">
              <div className="case-study-card__image">💰</div>
              <div className="case-study-card__content">
                <div className="case-study-card__tags">
                  <span className="case-study-card__tag">FinTech</span>
                  <span className="case-study-card__tag--industry case-study-card__tag">Mobile App</span>
                </div>
                <h3 className="case-study-card__title">Digital Banking Platform</h3>
                <p className="case-study-card__description">
                  Scaled platform to support 500K+ users with real-time payments.
                </p>
                <div className="case-study-card__link">Read case study →</div>
              </div>
            </div>
            <div className="case-study-card">
              <div className="case-study-card__image">🏭</div>
              <div className="case-study-card__content">
                <div className="case-study-card__tags">
                  <span className="case-study-card__tag">Manufacturing</span>
                  <span className="case-study-card__tag--industry case-study-card__tag">IoT</span>
                </div>
                <h3 className="case-study-card__title">Supply Chain Optimization</h3>
                <p className="case-study-card__description">
                  Reduced operational costs by 28% through predictive analytics.
                </p>
                <div className="case-study-card__link">Read case study →</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Innovlogic Section */}
      <section className="section">
        <div className="container">
          <div className="section-label">WHY INNOVLOGIC</div>
          <h2 className="section-title">What sets us apart</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">Innovation-First Approach</h3>
              <p className="capability-card__text">
                We prioritize cutting-edge solutions that push boundaries and create competitive advantages for your business.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Industry Expertise</h3>
              <p className="capability-card__text">
                Deep experience across healthcare, finance, technology, and more enables us to solve industry-specific challenges.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">End-to-End Delivery</h3>
              <p className="capability-card__text">
                From strategy and design to implementation and support, we own every aspect of your project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-label">TESTIMONIALS</div>
          <h2 className="section-title">What our clients say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p className="testimonial-card__quote">
                "Innovlogic transformed our product vision into reality. Their team's expertise and dedication were exceptional."
              </p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">JD</div>
                <div>
                  <div className="testimonial-card__name">John Davis</div>
                  <div className="testimonial-card__role">CEO, TechStart Inc</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-card__quote">
                "Working with Innovlogic was a game-changer. They delivered on time and exceeded our expectations."
              </p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">SR</div>
                <div>
                  <div className="testimonial-card__name">Sarah Rogers</div>
                  <div className="testimonial-card__role">Product Manager, HealthTech</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-card__quote">
                "Their AI expertise helped us unlock new revenue streams. Highly recommend for any AI project."
              </p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">MP</div>
                <div>
                  <div className="testimonial-card__name">Michael Park</div>
                  <div className="testimonial-card__role">CTO, FinanceFlow</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to drive innovation?</h2>
          <p className="cta-section__text">
            Let's work together to bring your vision to life and create lasting impact.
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
