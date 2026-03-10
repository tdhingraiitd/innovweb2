import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function BuildAndShip() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const capabilities = [
    { title: 'Product Strategy', description: 'Define the vision, target customer, and success metrics' },
    { title: 'Engineering', description: 'Build scalable, secure, and maintainable systems from day one' },
    { title: 'Design & UX', description: 'Create intuitive experiences that users love' },
    { title: 'Go-to-Market', description: 'Launch strategy that gets your product in customers\' hands' },
    { title: 'Team Building', description: 'Hire and onboard engineers and product people' },
    { title: 'Operations', description: 'Project management, communication, and execution discipline' }
  ];

  const processSteps = [
    {
      number: '1',
      title: 'Discovery & Planning',
      description: 'We work with you to understand your vision, customer, and constraints. We define scope, timeline, and success metrics.',
      badge: '1-2 weeks'
    },
    {
      number: '2',
      title: 'Design & Architecture',
      description: 'Our team designs the user experience and technical architecture. We plan the phased rollout and set up infrastructure.',
      badge: '2-4 weeks'
    },
    {
      number: '3',
      title: 'Build & Iterate',
      description: 'We ship incrementally, getting customer feedback every sprint. We adjust based on what we learn.',
      badge: 'Ongoing'
    },
    {
      number: '4',
      title: 'Launch & Scale',
      description: 'We help you launch, monitor performance, and scale. We can transition the product to your team or stay for ongoing support.',
      badge: 'Flexible'
    }
  ];

  const faqs = [
    {
      question: 'How long does it take to build a product?',
      answer: 'It depends on scope and complexity. An MVP for a SaaS product typically takes 3-4 months. A larger platform might be 6-9 months or more. We focus on shipping valuable features early and iterating based on feedback.'
    },
    {
      question: 'Who owns the code?',
      answer: 'You do. We build for you, and we can transition the codebase and team to your control. Many companies choose to hire our team members as full-time employees.'
    },
    {
      question: 'Can you work with my existing team?',
      answer: 'Yes. We\'ve successfully augmented in-house teams. We bring expertise, speed, and discipline. We also help mentor your team and transfer knowledge as we go.'
    },
    {
      question: 'What if requirements change during development?',
      answer: 'We expect requirements to evolve. We work in short sprints, get regular feedback, and adjust the roadmap accordingly. Changes are managed through clear communication and documentation.'
    },
    {
      question: 'How do you handle scaling after launch?',
      answer: 'We design for scale from the start. After launch, we monitor performance and help you scale infrastructure, optimize code, and manage growth. We can stay on for ongoing support or hand off to your team.'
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
            <span>Build & Ship</span>
          </div>
          <h1 className="page-header__title">Build & Ship — from idea to product.</h1>
          <p className="page-header__description">
            End-to-end product development with a dedicated team. We take ownership of your vision and deliver a product that scales.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats__grid">
            <div>
              <div className="stat__value">75+</div>
              <div className="stat__label">Products built</div>
            </div>
            <div>
              <div className="stat__value">3-4mo</div>
              <div className="stat__label">Avg MVP timeline</div>
            </div>
            <div>
              <div className="stat__value">100%</div>
              <div className="stat__label">Code ownership to you</div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">What's Included</h2>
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
                    <span className="process-step__badge">{step.badge}</span>
                  </div>
                  <div className="process-step__text">{step.description}</div>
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
          <h2 className="cta-section__title">Ready to ship?</h2>
          <p className="cta-section__text">Let's turn your idea into a product.</p>
          <Link to="/contact" className="btn btn--primary">Book a Discovery Call</Link>
        </div>
      </section>
    </div>
  );
}
