import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function AllIndustries() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const industries = [
    {
      title: 'Healthcare & Life Sciences',
      description: 'EMR platforms, telemedicine, AI diagnostics, and patient engagement solutions.',
      icon: '🏥',
      path: '/industries/healthcare'
    },
    {
      title: 'Financial Services',
      description: 'Payment systems, lending platforms, RegTech, and digital banking solutions.',
      icon: '💳',
      path: '/industries/financial-services'
    },
    {
      title: 'Technology & Telecommunications',
      description: 'SaaS platforms, mobile apps, cloud infrastructure, and data analytics.',
      icon: '📱',
      path: '/industries/technology'
    },
    {
      title: 'Energy, Resources & Industrials',
      description: 'IoT solutions, predictive maintenance, supply chain, and operations automation.',
      icon: '⚡',
      path: '/industries/energy'
    },
    {
      title: 'Government & Public Services',
      description: 'Citizen portals, case management, compliance systems, and public records.',
      icon: '🏛️',
      path: '/industries/government'
    },
    {
      title: 'Consumer',
      description: 'Mobile apps, e-commerce, marketplaces, and community platforms.',
      icon: '👥',
      path: '/industries/consumer'
    }
  ];

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Industries</span>
          </div>
          <h1 className="page-header__title">Industries We Serve</h1>
          <p className="page-header__description">
            We have deep expertise across diverse industries. Our experience in healthcare, finance, technology, energy, government, and consumer sectors enables us to build solutions tailored to your industry's unique challenges.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-grid">
            {industries.map((industry, idx) => (
              <Link key={idx} to={industry.path} style={{ textDecoration: 'none' }}>
                <div className="service-card">
                  <div className="service-card__icon">{industry.icon}</div>
                  <h3 className="service-card__title">{industry.title}</h3>
                  <p className="service-card__description">{industry.description}</p>
                  <div className="service-card__link">Learn more →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Cross-Industry Expertise</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">Regulatory Compliance</h3>
              <p className="capability-card__text">
                HIPAA, GDPR, PCI-DSS, SOC 2, FedRAMP, and industry-specific compliance built-in.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Enterprise Security</h3>
              <p className="capability-card__text">
                Multi-layer security architecture, encryption, authentication, and audit trails.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Industry Knowledge</h3>
              <p className="capability-card__text">
                Domain expertise in workflows, regulations, and best practices for your industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to transform your industry?</h2>
          <p className="cta-section__text">
            Let's explore how we can build solutions tailored to your industry's unique needs.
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
