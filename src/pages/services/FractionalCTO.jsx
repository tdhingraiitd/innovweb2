import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function FractionalCTO() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const capabilities = [
    { title: 'Architecture & Infrastructure', description: 'Scalable systems design, cloud infrastructure, DevOps strategy' },
    { title: 'Engineering Team Building', description: 'Hiring, mentoring, and building high-performing engineering teams' },
    { title: 'Technology Strategy', description: 'Tech stack selection, roadmap planning, and technology vision' },
    { title: 'Product Development', description: 'From MVP to scale, we guide product-engineering alignment' },
    { title: 'Security & Compliance', description: 'Data security, HIPAA, GDPR, SOC 2, and regulatory compliance' },
    { title: 'Technical Due Diligence', description: 'Investor relations, M&A tech assessments, risk evaluation' }
  ];

  const engagementModels = [
    {
      title: 'Part-time Leadership',
      description: '2-3 days per week embedded in your team.',
      bestFor: 'Growing companies needing senior guidance without full-time overhead'
    },
    {
      title: 'Project-based',
      description: 'Focused engagement on specific initiatives.',
      bestFor: 'Targeted technical work like infrastructure redesign or team scaling'
    },
    {
      title: 'Advisory',
      description: 'Strategic guidance on an as-needed basis.',
      bestFor: 'Decisions on hiring, technology choices, or critical architectural questions'
    }
  ];

  const faqs = [
    {
      question: 'How is fractional different from hiring a full CTO?',
      answer: 'Fractional CTOs provide senior technical leadership without the overhead of a full-time hire. You get proven experience, strategy, and execution for less cost, with flexibility to scale up or down as your needs change.'
    },
    {
      question: 'How do we get started?',
      answer: 'We begin with a discovery call to understand your challenges, tech stack, and goals. From there, we propose an engagement model and schedule that works for your team.'
    },
    {
      question: 'Can you work with our existing CTO?',
      answer: 'Absolutely. Many companies use fractional CTOs to support their existing technical leader—whether for specific projects, skills gaps, or to free up their CTO to focus on core responsibilities.'
    },
    {
      question: 'What if we want to transition to a full-time hire?',
      answer: 'We help with hiring, onboarding, and knowledge transfer. We can stay on to mentor a new full-time CTO or gradually hand off responsibilities.'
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
            <Link to="/">Services</Link>
            <span>•</span>
            <span>Fractional CTO</span>
          </div>
          <h1 className="page-header__title">Fractional CTO for startups that need to ship.</h1>
          <p className="page-header__description">
            Senior technical leadership embedded in your team. We handle architecture, engineering culture, technology strategy, and execution so you can focus on the business.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats__grid">
            <div>
              <div className="stat__value">75+</div>
              <div className="stat__label">Products shipped</div>
            </div>
            <div>
              <div className="stat__value">$140M+</div>
              <div className="stat__label">ARR built</div>
            </div>
            <div>
              <div className="stat__value">15+</div>
              <div className="stat__label">Years in tech</div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="section">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">What We Do</h2>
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

      {/* Engagement Models Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">How We Work</h2>
          <div className="engagement-grid">
            {engagementModels.map((model, idx) => (
              <div key={idx} className="engagement-card">
                <h3 className="engagement-card__title">{model.title}</h3>
                <p className="engagement-card__text">{model.description}</p>
                <div className="engagement-card__best-for">
                  <strong>Best for:</strong> {model.bestFor}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">Questions?</h2>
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
          <h2 className="cta-section__title">Ready to build?</h2>
          <p className="cta-section__text">Let's talk about what you're shipping next.</p>
          <Link to="/contact" className="btn btn--primary">Book a Strategy Call</Link>
        </div>
      </section>
    </div>
  );
}
