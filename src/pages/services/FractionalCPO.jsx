import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function FractionalCPO() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const capabilities = [
    { title: 'Product Strategy', description: 'Market analysis, positioning, and long-term product vision' },
    { title: 'User Research', description: 'Customer discovery, interviews, and insights that drive decisions' },
    { title: 'Roadmap Planning', description: 'Prioritization, feature planning, and execution frameworks' },
    { title: 'Go-to-Market', description: 'Launch strategy, pricing, positioning, and market entry' },
    { title: 'Product Analytics', description: 'Metrics, dashboards, and data-driven decision making' },
    { title: 'Team Mentoring', description: 'Building product teams and mentoring product managers' }
  ];

  const engagementModels = [
    {
      title: 'Part-time Leadership',
      description: '2-3 days per week embedded in your team.',
      bestFor: 'Growing companies needing product strategy and execution'
    },
    {
      title: 'Project-based',
      description: 'Focused work on go-to-market, repositioning, or major launches.',
      bestFor: 'Specific product initiatives with defined outcomes'
    },
    {
      title: 'Advisory',
      description: 'Strategic guidance on product decisions.',
      bestFor: 'Companies with existing CPOs needing outside perspective'
    }
  ];

  const faqs = [
    {
      question: 'When should we hire a fractional CPO?',
      answer: 'Fractional CPOs are ideal for startups with $1M-$20M ARR who need product expertise but don\'t yet have the scale to hire full-time. They\'re also useful when you need specific expertise like go-to-market or repositioning.'
    },
    {
      question: 'Can you help us define our product roadmap?',
      answer: 'Yes. We work with your team to conduct user research, understand priorities, and build a roadmap that aligns product development with business goals.'
    },
    {
      question: 'Do you work with non-technical founders?',
      answer: 'Absolutely. Many of our clients are non-technical founders. We translate between product and engineering, help you make informed decisions, and mentor your team.'
    },
    {
      question: 'How do you approach go-to-market?',
      answer: 'We start by understanding your product, target customer, and competitive landscape. From there, we develop positioning, messaging, pricing, and a launch strategy that drives growth.'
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
            <span>Fractional CPO</span>
          </div>
          <h1 className="page-header__title">Fractional CPO for product-led growth.</h1>
          <p className="page-header__description">
            Product leadership that drives growth. From strategy to go-to-market, we help you build products customers love and a business that scales.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats__grid">
            <div>
              <div className="stat__value">75+</div>
              <div className="stat__label">Products launched</div>
            </div>
            <div>
              <div className="stat__value">$140M+</div>
              <div className="stat__label">ARR created</div>
            </div>
            <div>
              <div className="stat__value">15+</div>
              <div className="stat__label">Years building products</div>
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
          <h2 className="section-title">Engagement Models</h2>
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
          <h2 className="cta-section__title">Let's build your product.</h2>
          <p className="cta-section__text">Product-market fit isn't a sprint—it's a journey. Let's walk it together.</p>
          <Link to="/contact" className="btn btn--primary">Book a Strategy Call</Link>
        </div>
      </section>
    </div>
  );
}
