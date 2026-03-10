import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Fintech() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const capabilities = [
    { title: 'Payment Systems', description: 'Build payment processors, wallets, and transaction infrastructure' },
    { title: 'Lending Platforms', description: 'Loan origination, underwriting, and servicing systems' },
    { title: 'RegTech Solutions', description: 'Compliance, KYC/AML, reporting, and regulatory technology' },
    { title: 'Banking APIs', description: 'Core banking systems, account management, and API infrastructure' },
    { title: 'Insurance Platforms', description: 'Underwriting, claims, and insurance management systems' },
    { title: 'Blockchain & Crypto', description: 'Smart contracts, wallets, DEXs, and blockchain applications' }
  ];

  const caseStudies = [
    {
      title: 'Payment Gateway',
      category: 'Payments',
      description: 'Built a modern payment processing platform that reduced transaction costs by 40% for e-commerce merchants.',
      icon: '💳'
    },
    {
      title: 'Lending Platform',
      category: 'Fintech',
      description: 'End-to-end lending platform with algorithmic underwriting, credit analysis, and investor management.',
      icon: '💰'
    },
    {
      title: 'Compliance Pipeline',
      category: 'RegTech',
      description: 'Re-architected compliance infrastructure to serve enterprise financial institutions at scale.',
      icon: '📋'
    }
  ];

  const faqs = [
    {
      question: 'What regulations apply to fintech?',
      answer: 'It depends on what you build. Payment processors need compliance with PCI-DSS, ACH rules, and banking regulations. Lending platforms need SEC, CFPB, and state lending law compliance. We help you navigate regulatory requirements early.'
    },
    {
      question: 'How secure is your financial infrastructure?',
      answer: 'We build with encryption, PCI-DSS compliance, secure authentication, and regular security audits. Financial data security is paramount—we design for it from day one.'
    },
    {
      question: 'Can you help with fundraising?',
      answer: 'Yes. We help with technical due diligence prep, architecture documentation, and investor presentations. Our experience helps investors understand and trust your technical foundation.'
    },
    {
      question: 'Do you have experience with compliance?',
      answer: 'Yes. We work with legal and compliance consultants to ensure your platform meets regulatory requirements. We understand reporting, KYC/AML, and licensing requirements.'
    },
    {
      question: 'How do you handle transaction volume?',
      answer: 'We design financial systems to scale from day one. We use robust databases, message queues, and distributed systems to handle high transaction volumes reliably.'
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
            <span>Fintech</span>
          </div>
          <h1 className="page-header__title">Fractional CTO for fintech companies building the future of finance.</h1>
          <p className="page-header__description">
            We've built payment systems, lending platforms, RegTech solutions, and blockchain applications. We understand financial infrastructure, security, and compliance.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats stats--dark">
        <div className="container">
          <div className="stats__grid">
            <div>
              <div className="stat__value">$140M+</div>
              <div className="stat__label">Fintech ARR created</div>
            </div>
            <div>
              <div className="stat__value">$1B+</div>
              <div className="stat__label">Transaction volume processed</div>
            </div>
            <div>
              <div className="stat__value">IPO</div>
              <div className="stat__label">Guided multiple companies</div>
            </div>
            <div>
              <div className="stat__value">10+ Years</div>
              <div className="stat__label">In fintech</div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">Fintech Expertise</h2>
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
          <h2 className="section-title">Fintech Case Studies</h2>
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
          <h2 className="section-title">Fintech Questions?</h2>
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
          <h2 className="cta-section__title">Let's build fintech that scales.</h2>
          <p className="cta-section__text">Tell us about your fintech vision.</p>
          <Link to="/contact" className="btn btn--primary">Book a Strategy Call</Link>
        </div>
      </section>
    </div>
  );
}
