import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function SaaS() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const capabilities = [
    { title: 'Multi-tenant Architecture', description: 'Build SaaS platforms that scale across thousands of customers' },
    { title: 'API Design', description: 'RESTful and GraphQL APIs that empower integrations and extensions' },
    { title: 'Scalability & Performance', description: 'Infrastructure that grows with your user base and data' },
    { title: 'CI/CD & DevOps', description: 'Automated testing, deployment, and monitoring for reliability' },
    { title: 'Analytics & Usage Tracking', description: 'Understand user behavior and product adoption' },
    { title: 'Platform Engineering', description: 'Internal tools, SDKs, and developer experience' }
  ];

  const caseStudies = [
    {
      title: 'Project Management SaaS',
      category: 'SaaS',
      description: 'Built a collaborative project management platform that scaled to 100,000+ users with real-time collaboration.',
      icon: '📋'
    },
    {
      title: 'Analytics Platform',
      category: 'Data',
      description: 'End-to-end analytics SaaS with real-time dashboards, custom reports, and API access for 50+ enterprise customers.',
      icon: '📊'
    },
    {
      title: 'Customer Success SaaS',
      category: 'SaaS',
      description: 'Built platform helping companies manage customer relationships with automated workflows and reporting.',
      icon: '🎯'
    }
  ];

  const faqs = [
    {
      question: 'What makes a good multi-tenant architecture?',
      answer: 'Multi-tenancy requires careful isolation of data, flexible billing, role-based access, and efficient resource usage. We design for tenant isolation, performance, and operational simplicity from day one.'
    },
    {
      question: 'How do you handle scaling?',
      answer: 'We use caching, database optimization, load balancing, and microservices. We also build monitoring and alerting to catch issues before they affect users.'
    },
    {
      question: 'What about integrations and APIs?',
      answer: 'Great SaaS platforms have extensible APIs. We help you design APIs that empower customers and partners to build on your platform.'
    },
    {
      question: 'How do you measure product-market fit?',
      answer: 'We help you instrument your product with analytics, set up dashboards for key metrics, and understand user behavior. This informs product development and growth strategy.'
    },
    {
      question: 'Can you help us migrate from on-premise to SaaS?',
      answer: 'Yes. We\'ve helped companies transition from on-premise to multi-tenant SaaS. It involves careful planning, data migration, and customer communication.'
    }
  ];

  return (
    <div>
      {/* Page Header */}
      <section className="page-header page-header--dark">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link to="/">Home</Link>
            <span>•</span>
            <Link to="/">Industries</Link>
            <span>•</span>
            <span>SaaS</span>
          </div>
          <h1 className="page-header__title">Fractional CTO for SaaS companies scaling to the next stage.</h1>
          <p className="page-header__description">
            We've built multi-tenant SaaS platforms from scratch. We know how to architect for scale, build great APIs, and manage growing product complexity.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats stats--dark">
        <div className="container">
          <div className="stats__grid">
            <div>
              <div className="stat__value">$140M+</div>
              <div className="stat__label">SaaS ARR built</div>
            </div>
            <div>
              <div className="stat__value">1M+</div>
              <div className="stat__label">SaaS users supported</div>
            </div>
            <div>
              <div className="stat__value">100x</div>
              <div className="stat__label">Typical growth scale</div>
            </div>
            <div>
              <div className="stat__value">15+ Years</div>
              <div className="stat__label">SaaS expertise</div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">SaaS Expertise</h2>
          <div className="capabilities-grid">
            {capabilities.map((cap, idx) => (
              <div key={idx} className="capability-card">
                <h3 className="capability-card__title">{cap.title}</h3>
                <p className="capability-card__text">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="section">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">SaaS Case Studies</h2>
          <div className="case-studies-grid">
            {caseStudies.map((study, idx) => (
              <div key={idx} className="case-study-card">
                <div className="case-study-card__image">{study.icon}</div>
                <div className="case-study-card__content">
                  <div className="case-study-card__tags">
                    <span className="case-study-card__tag case-study-card__tag--industry">{study.category}</span>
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

      {/* FAQ Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">SaaS Questions?</h2>
          <div className="faq-list">
            {faqs.map((faq, idx) => (
              <div key={idx} className="faq-item">
                <div className="faq-item__question">
                  {faq.question}
                </div>
                <div className="faq-item__answer">
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section cta-section--dark">
        <div className="container">
          <h2 className="cta-section__title">Let's scale your SaaS.</h2>
          <p className="cta-section__text">Tell us about your growth challenges.</p>
          <Link to="/contact" className="btn btn--primary">Book a Strategy Call</Link>
        </div>
      </section>
    </div>
  );
}
