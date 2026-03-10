import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function AllServices() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      title: 'Product Consulting',
      description: 'Transform your vision into a market-ready product with strategic guidance.',
      icon: '🎯',
      path: '/services/product-consulting'
    },
    {
      title: 'Rapid Prototyping',
      description: 'Validate ideas quickly with functional prototypes and user testing.',
      icon: '⚡',
      path: '/services/rapid-prototyping'
    },
    {
      title: 'Agile Development',
      description: 'Deliver quality software with iterative development and continuous integration.',
      icon: '🔄',
      path: '/services/agile-development'
    },
    {
      title: 'AI & Analytics',
      description: 'Unlock insights from your data with machine learning and analytics.',
      icon: '🤖',
      path: '/services/ai-analytics'
    },
    {
      title: 'Generative AI',
      description: 'Harness the power of large language models and AI agents.',
      icon: '✨',
      path: '/services/generative-ai'
    },
    {
      title: 'EHR Integration',
      description: 'Seamless integration with major EHR systems and healthcare platforms.',
      icon: '🏥',
      path: '/services/ehr-integration'
    }
  ];

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Services</span>
          </div>
          <h1 className="page-header__title">Our Services</h1>
          <p className="page-header__description">
            We offer comprehensive solutions spanning product strategy, development, and advanced technologies. Each service is designed to accelerate your growth and drive measurable impact.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-grid">
            {services.map((service, idx) => (
              <Link key={idx} to={service.path} style={{ textDecoration: 'none' }}>
                <div className="service-card">
                  <div className="service-card__icon">{service.icon}</div>
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__description">{service.description}</p>
                  <div className="service-card__link">Learn more →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Why Choose Innovlogic?</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">Proven Expertise</h3>
              <p className="capability-card__text">
                Deep experience delivering solutions across healthcare, finance, technology, and more.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Innovation First</h3>
              <p className="capability-card__text">
                We stay at the cutting edge of technology to deliver competitive advantages for your business.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">End-to-End Partnership</h3>
              <p className="capability-card__text">
                From discovery through implementation and beyond, we're invested in your success.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to get started?</h2>
          <p className="cta-section__text">
            Let's explore which services are right for your business and create a plan for success.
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
