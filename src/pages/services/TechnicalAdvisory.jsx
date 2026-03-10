import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function TechnicalAdvisory() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const capabilities = [
    { title: 'Architecture Reviews', description: 'Evaluate your tech stack and infrastructure for scalability and security' },
    { title: 'Due Diligence', description: 'Technical assessments for M&A, fundraising, and investor relations' },
    { title: 'Vendor Selection', description: 'Expert guidance on tools, platforms, and technology partnerships' },
    { title: 'Technology Strategy', description: 'Long-term planning for tech decisions and organizational growth' },
    { title: 'Recruitment Support', description: 'Help hiring strong technical leadership or specialized roles' },
    { title: 'Risk Assessment', description: 'Identify technical debt, security risks, and compliance gaps' }
  ];

  const engagementModels = [
    {
      title: 'On-Demand Advice',
      description: 'Call us when you need perspective on specific decisions.',
      bestFor: 'Companies that need occasional strategic guidance'
    },
    {
      title: 'Structured Assessments',
      description: 'Deep dives into architecture, security, or team capabilities.',
      bestFor: 'Due diligence, hiring decisions, or roadmap planning'
    },
    {
      title: 'Board Advisory',
      description: 'Ongoing strategic guidance for investors and leadership.',
      bestFor: 'Companies seeking technical credibility with stakeholders'
    }
  ];

  const faqs = [
    {
      question: 'What is technical due diligence?',
      answer: 'It\'s an assessment of your technology, team, and engineering practices. We evaluate scalability, security, code quality, and organizational maturity. Useful for fundraising, M&A, or investor confidence.'
    },
    {
      question: 'Can you help us prepare for investor meetings?',
      answer: 'Yes. We help you articulate your technical vision, prepare for technical questions, and address investor concerns about technology and team.'
    },
    {
      question: 'How do you approach vendor selection?',
      answer: 'We ask: What are your requirements? What are the trade-offs? We help you evaluate options, negotiate contracts, and avoid costly mistakes.'
    },
    {
      question: 'Can you help us audit our security?',
      answer: 'We can assess your security posture, identify gaps, and recommend improvements. For comprehensive security audits, we may partner with specialized firms.'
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
            <span>Technical Advisory</span>
          </div>
          <h1 className="page-header__title">Technical Advisory for critical decisions.</h1>
          <p className="page-header__description">
            Expert guidance when it matters. From architecture reviews to due diligence to vendor selection, we provide the perspective you need to make confident technical decisions.
          </p>
        </div>
      </section>

      {/* Why Advisory */}
      <section className="section">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">When You Need Us</h2>
          <ul style={{ maxWidth: '700px', fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--color-text-light)' }}>
            <li>• Evaluating a major technology decision or replatforming initiative</li>
            <li>• Preparing for investor meetings or due diligence</li>
            <li>• Assessing your team's capabilities and structure</li>
            <li>• Reviewing architecture before scaling to the next level</li>
            <li>• Evaluating acquisition or partnership opportunities</li>
            <li>• Navigating compliance and regulatory requirements</li>
          </ul>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="section section--alt">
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
      <section className="section">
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
      <section className="section section--alt">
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
          <h2 className="cta-section__title">Get expert perspective.</h2>
          <p className="cta-section__text">Let's talk about the decision you're facing.</p>
          <Link to="/contact" className="btn btn--primary">Book a Consultation</Link>
        </div>
      </section>
    </div>
  );
}
