import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function HowWeWork() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const processSteps = [
    {
      number: '1',
      title: 'Discovery',
      timeframe: 'Week 1',
      description: 'We listen. What\'s your vision? What are your challenges? What does success look like? We understand your business, tech stack, team, and goals.',
      deliverables: 'Engagement plan, initial assessment, communication cadence'
    },
    {
      number: '2',
      title: 'Strategy',
      timeframe: 'Weeks 2-3',
      description: 'We create a roadmap. Technology strategy, engineering organization plan, hiring roadmap, and execution plan.',
      deliverables: 'Technical roadmap, organizational structure, hiring plan, risk assessment'
    },
    {
      number: '3',
      title: 'Execution',
      timeframe: 'Ongoing',
      description: 'We execute. Code review, architecture decisions, team mentoring, hiring, culture building, and shipping products.',
      deliverables: 'Shipped features, hired team members, established processes, mentored leaders'
    },
    {
      number: '4',
      title: 'Transition',
      timeframe: 'Optional',
      description: 'We hand off. Knowledge transfer to your team, document decisions, and mentor your full-time CTO. Or we stay on for ongoing support.',
      deliverables: 'Documentation, mentored CTO, established processes, knowledge base'
    }
  ];

  const engagementModels = [
    {
      title: 'Fractional Leadership',
      description: '2-3 days per week embedded in your team as your technical leader.',
      bestFor: 'Companies needing hands-on technical guidance and team building'
    },
    {
      title: 'Project Delivery',
      description: 'Dedicated focus on specific initiatives like MVP development or platform replatforming.',
      bestFor: 'Fixed-scope projects with defined outcomes'
    },
    {
      title: 'Technical Advisory',
      description: 'Strategic guidance on an as-needed basis for critical decisions.',
      bestFor: 'Companies with existing technical leadership needing outside perspective'
    }
  ];

  const pricingNotes = [
    { title: 'No Fixed Prices', description: 'We don\'t believe in one-size-fits-all pricing. Every engagement is unique.' },
    { title: 'Value-Aligned', description: 'We align our fees with the value we create. You succeed, we succeed.' },
    { title: 'Flexible Models', description: 'Retainers, fixed-scope projects, hourly rates, or equity—we work with what works for you.' },
    { title: 'Transparent', description: 'Clear communication about costs, scope, and expectations from day one.' }
  ];

  return (
    <div>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link to="/">Home</Link>
            <span>•</span>
            <span>How We Work</span>
          </div>
          <h1 className="page-header__title">Embedded leadership, not external advice.</h1>
          <p className="page-header__description">
            We don't just advise—we work alongside your team. We ship products, mentor leaders, and build the engineering culture you need to scale.
          </p>
        </div>
      </section>

      {/* Process Section */}
      <section className="section">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">Our Process</h2>
          <div className="process-steps">
            {processSteps.map((step, idx) => (
              <div key={idx} className="process-step">
                <div className="process-step__number">{step.number}</div>
                <div className="process-step__content">
                  <div className="process-step__title">
                    {step.title}
                    <span className="process-step__badge">{step.timeframe}</span>
                  </div>
                  <div className="process-step__text">{step.description}</div>
                  <div className="process-step__deliverables">
                    <strong>Deliverables:</strong> {step.deliverables}
                  </div>
                </div>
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

      {/* Pricing Philosophy Section */}
      <section className="section">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">Pricing Philosophy</h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-light)', marginBottom: '48px', maxWidth: '700px' }}>
            We believe pricing should align with value. There's no one-size-fits-all model. Every engagement is structured based on your needs, timeline, and budget.
          </p>
          <div className="services-grid">
            {pricingNotes.map((note, idx) => (
              <div key={idx} className="service-card">
                <h3 className="service-card__title">{note.title}</h3>
                <p className="service-card__description">{note.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">What to Expect</h2>
          <ul style={{ maxWidth: '700px', fontSize: '1.05rem', lineHeight: '2', color: 'var(--color-text-light)' }}>
            <li>✓ Regular sync-ups and transparent communication</li>
            <li>✓ Hands-on involvement in architecture, hiring, and culture</li>
            <li>✓ Mentoring your team, not replacing them</li>
            <li>✓ Code reviews, design decisions, and technical guidance</li>
            <li>✓ Flexibility to adjust scope and timeline based on learnings</li>
            <li>✓ Documentation so you retain knowledge after we transition</li>
          </ul>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section cta-section--dark">
        <div className="container">
          <h2 className="cta-section__title">Ready to talk?</h2>
          <p className="cta-section__text">Let's discuss what you're building and how we can help.</p>
          <Link to="/contact" className="btn btn--primary">Schedule a Conversation</Link>
        </div>
      </section>
    </div>
  );
}
