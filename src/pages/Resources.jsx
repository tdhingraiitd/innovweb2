import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Resources() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const resources = [
    {
      tag: 'Guide',
      topic: 'Hiring',
      title: 'Fractional CTO Hiring Guide',
      description: 'Everything you need to know about hiring a fractional CTO. What to look for, questions to ask, and how to evaluate candidates.',
      link: '#'
    },
    {
      tag: 'Checklist',
      topic: 'Due Diligence',
      title: 'Technical Due Diligence Checklist',
      description: 'A comprehensive checklist for evaluating a company\'s technical health. Use before investing, acquiring, or joining a company.',
      link: '#'
    },
    {
      tag: 'Template',
      topic: 'Planning',
      title: 'Product Roadmap Template',
      description: 'A battle-tested product roadmap template used by successful startups. Includes quarters, initiatives, metrics, and dependencies.',
      link: '#'
    }
  ];

  return (
    <div>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link to="/">Home</Link>
            <span>•</span>
            <span>Resources</span>
          </div>
          <h1 className="page-header__title">Tools we actually use.</h1>
          <p className="page-header__description">
            Guides, templates, and checklists built from 15+ years of shipping products and scaling teams. Free resources to help you succeed.
          </p>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="section">
        <div className="container">
          <div className="resources-grid">
            {resources.map((resource, idx) => (
              <div key={idx} className="resource-card">
                <span className="resource-card__tag">{resource.tag}</span>
                <div className="resource-card__topic">{resource.topic}</div>
                <h3 className="resource-card__title">{resource.title}</h3>
                <p className="resource-card__text">{resource.description}</p>
                <a href={resource.link} className="resource-card__link">Get resource <span>→</span></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Resources CTA */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">Need something custom?</h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-light)', marginBottom: '32px', maxWidth: '600px' }}>
            We can create custom templates, guides, and checklists tailored to your specific industry or challenge.
          </p>
          <Link to="/contact" className="btn btn--primary">Get in Touch</Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section cta-section--dark">
        <div className="container">
          <h2 className="cta-section__title">Ready to go deeper?</h2>
          <p className="cta-section__text">Let's talk about how we can help you build and scale.</p>
          <Link to="/contact" className="btn btn--primary">Book a Strategy Call</Link>
        </div>
      </section>
    </div>
  );
}
