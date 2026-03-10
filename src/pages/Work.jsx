import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Work() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activeFilter, setActiveFilter] = useState('all');

  const caseStudies = [
    {
      title: 'Aesthetic Record',
      category: 'Healthcare',
      tagColor: '#2d8a4e',
      description: 'Modern EMR platform for aesthetic practitioners. Built with HIPAA compliance, appointment scheduling, and patient records system.',
      icon: '🏥',
      industry: 'healthcare'
    },
    {
      title: 'KAALA',
      category: 'SaaS',
      tagColor: '#c17f3e',
      description: 'End-to-end veterinary management platform connecting practitioners with pet owners across India.',
      icon: '🐾',
      industry: 'saas'
    },
    {
      title: 'Compliance Pipeline Re-architecture',
      category: 'Fintech',
      tagColor: '#1a5a7e',
      description: 'Re-architected legacy compliance infrastructure to serve enterprise financial institutions at scale.',
      icon: '📋',
      industry: 'fintech'
    },
    {
      title: 'Mental Health Telehealth Platform',
      category: 'Healthcare',
      tagColor: '#2d8a4e',
      description: 'Secure telehealth platform connecting therapists with patients. Includes video sessions, messaging, and session recording.',
      icon: '🧠',
      industry: 'healthcare'
    },
    {
      title: 'Payment Processing System',
      category: 'Fintech',
      tagColor: '#1a5a7e',
      description: 'Modern payment processor for e-commerce merchants. Reduced transaction costs by 40% compared to legacy systems.',
      icon: '💳',
      industry: 'fintech'
    },
    {
      title: 'SaaS Analytics Dashboard',
      category: 'SaaS',
      tagColor: '#c17f3e',
      description: 'Real-time analytics platform with custom dashboards, reporting, and API access for enterprise customers.',
      icon: '📊',
      industry: 'saas'
    }
  ];

  const filters = [
    { label: 'All', value: 'all' },
    { label: 'Healthcare', value: 'healthcare' },
    { label: 'Fintech', value: 'fintech' },
    { label: 'SaaS', value: 'saas' }
  ];

  const filteredCaseStudies = activeFilter === 'all'
    ? caseStudies
    : caseStudies.filter(study => study.industry === activeFilter);

  return (
    <div>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link to="/">Home</Link>
            <span>•</span>
            <span>Work</span>
          </div>
          <h1 className="page-header__title">Our Work</h1>
          <p className="page-header__description">
            Case studies from our fractional CTO and CPO engagements. Real companies, real products, real impact.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', gap: '12px', marginBottom: '48px', flexWrap: 'wrap' }}>
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`btn ${activeFilter === filter.value ? 'btn--primary' : 'btn--outline'}`}
                style={{
                  paddingLeft: '20px',
                  paddingRight: '20px',
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Case Studies Grid */}
          <div className="case-studies-grid">
            {filteredCaseStudies.map((study, idx) => (
              <div key={idx} className="case-study-card">
                <div className="case-study-card__image">{study.icon}</div>
                <div className="case-study-card__content">
                  <div className="case-study-card__tags">
                    <span
                      className="case-study-card__tag case-study-card__tag--industry"
                      style={{
                        backgroundColor: `${study.tagColor}20`,
                        color: study.tagColor
                      }}
                    >
                      {study.category}
                    </span>
                  </div>
                  <h3 className="case-study-card__title">{study.title}</h3>
                  <p className="case-study-card__description">{study.description}</p>
                  <a href="#" className="case-study-card__link">Read case study <span>→</span></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section cta-section--dark">
        <div className="container">
          <h2 className="cta-section__title">Ready to be a case study?</h2>
          <p className="cta-section__text">Let's talk about what you want to build.</p>
          <Link to="/contact" className="btn btn--primary">Book a Strategy Call</Link>
        </div>
      </section>
    </div>
  );
}
