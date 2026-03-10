import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Insights() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const articles = [
    {
      title: 'Building Scalable SaaS Architecture: Best Practices for Growth',
      category: 'Technology',
      topic: 'SaaS Development',
      excerpt: 'Learn the key architectural decisions that enable SaaS platforms to scale from hundreds to millions of users without rebuilding.'
    },
    {
      title: 'HIPAA Compliance: What You Need to Know When Building Healthcare Apps',
      category: 'Healthcare',
      topic: 'Compliance & Security',
      excerpt: 'A comprehensive guide to HIPAA requirements, common pitfalls, and how to build compliant healthcare applications from day one.'
    },
    {
      title: 'AI & Machine Learning in Production: From Model to Deployment',
      category: 'AI & Analytics',
      topic: 'Machine Learning',
      excerpt: 'Explore the challenges of deploying ML models in production, from data pipelines to monitoring and continuous improvement.'
    },
    {
      title: 'Rapid Prototyping Techniques: Validating Ideas in Weeks',
      category: 'Product Development',
      topic: 'Product Strategy',
      excerpt: 'Discover the methodologies and tools that enable rapid validation of product ideas without expensive full-scale development.'
    },
    {
      title: 'The Future of Generative AI: LLMs, Agents, and Beyond',
      category: 'AI & Analytics',
      topic: 'Generative AI',
      excerpt: 'An in-depth look at the latest advances in generative AI, practical applications, and what the future holds.'
    },
    {
      title: 'EHR Integration Challenges: Navigating Healthcare Interoperability',
      category: 'Healthcare',
      topic: 'Integration',
      excerpt: 'Understanding HL7, FHIR, and the complexities of integrating with Epic, Cerner, and other major EHR systems.'
    },
    {
      title: 'DevOps and Continuous Integration: Building Deployment Confidence',
      category: 'Technology',
      topic: 'DevOps',
      excerpt: 'Best practices for setting up CI/CD pipelines, automated testing, and deployment automation for reliable releases.'
    },
    {
      title: 'Product-Market Fit: Finding Your Beachhead Market',
      category: 'Product Development',
      topic: 'Go-to-Market',
      excerpt: 'A strategic framework for identifying, targeting, and capturing your initial beachhead market for sustainable growth.'
    }
  ];

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Insights</span>
          </div>
          <h1 className="page-header__title">Insights & Articles</h1>
          <p className="page-header__description">
            Thought leadership and practical guidance on product development, technology, and innovation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="articles-grid">
            {articles.map((article, idx) => (
              <div key={idx} className="article-card">
                <div className="article-card__image"></div>
                <div className="article-card__content">
                  <div className="article-card__meta">
                    <span className="article-card__category">{article.category}</span>
                    <span className="article-card__topic">{article.topic}</span>
                  </div>
                  <h3 className="article-card__title">{article.title}</h3>
                  <p className="article-card__excerpt">{article.excerpt}</p>
                  <a href="#" className="article-card__link" style={{ display: 'inline-flex', gap: '4px', marginTop: '12px' }}>
                    Read article <span>→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Featured Topics</h2>
          <div className="filter-chips">
            <button className="filter-chip filter-chip--active">All Articles</button>
            <button className="filter-chip">Technology</button>
            <button className="filter-chip">Healthcare</button>
            <button className="filter-chip">Product Development</button>
            <button className="filter-chip">AI & Analytics</button>
            <button className="filter-chip">Go-to-Market</button>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Stay updated with our latest insights</h2>
          <p className="cta-section__text">
            Subscribe to our newsletter for articles, best practices, and industry trends delivered to your inbox.
          </p>
          <div className="hero__actions">
            <button className="btn btn--primary">
              Subscribe
              <span className="btn-arrow">→</span>
            </button>
            <button className="btn btn--outline">View Resources</button>
          </div>
        </div>
      </section>
    </div>
  );
}
