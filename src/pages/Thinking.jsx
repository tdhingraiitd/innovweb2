import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Thinking() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const articles = [
    {
      category: 'Leadership',
      topic: 'Fractional Work',
      readTime: '5 min',
      title: 'Fractional CTO for Series A: When to Hire and What to Expect',
      excerpt: 'Is it time to hire a fractional CTO? We break down the signs your Series A startup needs technical leadership and how to find the right person.',
      date: '2024-02-15'
    },
    {
      category: 'Due Diligence',
      topic: 'Funding',
      readTime: '8 min',
      title: 'Technical Due Diligence Checklist: What Investors Want to Know',
      excerpt: 'A comprehensive checklist of technical and organizational questions investors will ask during due diligence. Use this to prepare your company.',
      date: '2024-02-10'
    },
    {
      category: 'Guide',
      topic: 'Hiring',
      readTime: '12 min',
      title: 'What Is a Fractional CTO? A Founder\'s Guide',
      excerpt: 'Everything you need to know about fractional CTOs: what they do, when you need one, and how they differ from full-time hires.',
      date: '2024-02-05'
    },
    {
      category: 'Trends',
      topic: 'Leadership',
      readTime: '6 min',
      title: 'Why More Companies Are Hiring Fractional CTOs',
      excerpt: 'The rise of fractional leadership in tech. Why startups are choosing fractional CTOs over full-time hires and how it\'s changing the industry.',
      date: '2024-01-30'
    },
    {
      category: 'Guide',
      topic: 'Hiring',
      readTime: '10 min',
      title: 'The Non-Technical Founder\'s Technology Playbook',
      excerpt: 'A guide for non-technical founders on making smart technology decisions. How to hire engineers, evaluate technical decisions, and scale your platform.',
      date: '2024-01-25'
    },
    {
      category: 'How-to',
      topic: 'Hiring',
      readTime: '15 min',
      title: 'The Complete Guide to Hiring a Fractional CTO',
      excerpt: 'Everything from defining your needs to negotiating terms. A step-by-step guide to finding and hiring the right fractional CTO for your company.',
      date: '2024-01-20'
    },
    {
      category: 'Case Study',
      topic: 'Scaling',
      readTime: '7 min',
      title: 'How We Saved a Fortune 500 Company $1M in Infrastructure Costs',
      excerpt: 'A case study on helping a large enterprise optimize their cloud infrastructure, reducing annual costs significantly while improving performance.',
      date: '2024-01-15'
    },
    {
      category: 'Case Study',
      topic: 'SaaS',
      readTime: '9 min',
      title: 'How We Scaled a Healthcare SaaS Platform to 100K Users',
      excerpt: 'From MVP to scale: the technology and organizational decisions that helped a healthcare SaaS platform grow to 100,000 users in 18 months.',
      date: '2024-01-10'
    },
    {
      category: 'Leadership',
      topic: 'Engineering',
      readTime: '6 min',
      title: 'Building World-Class Engineering Teams',
      excerpt: 'Best practices for building high-performing engineering teams. Hiring, mentoring, culture, and organizational structure that scale.',
      date: '2024-01-05'
    },
    {
      category: 'Architecture',
      topic: 'Tech',
      readTime: '11 min',
      title: 'Scalable Architecture: From MVP to Enterprise',
      excerpt: 'How to design software architecture that scales. From single-server MVPs to distributed systems serving millions of users.',
      date: '2023-12-30'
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
            <span>Thinking</span>
          </div>
          <h1 className="page-header__title">Ideas from the field.</h1>
          <p className="page-header__description">
            Practical insights on building products, leading teams, and navigating the technology landscape. From our 15+ years of experience shipping products and scaling teams.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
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
                    <span className="article-card__read-time">{article.readTime}</span>
                  </div>
                  <h3 className="article-card__title">{article.title}</h3>
                  <p className="article-card__excerpt">{article.excerpt}</p>
                  <div className="article-card__date">
                    {new Date(article.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section cta-section--dark">
        <div className="container">
          <h2 className="cta-section__title">Ready to learn more?</h2>
          <p className="cta-section__text">Get insights delivered to your inbox. Subscribe to our newsletter.</p>
          <Link to="/contact" className="btn btn--primary">Get in Touch</Link>
        </div>
      </section>
    </div>
  );
}
