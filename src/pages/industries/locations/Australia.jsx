import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Australia() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whyChoose = [
    {
      title: 'ANZ Market Understanding',
      description: 'We understand Australian and New Zealand markets, regulatory landscape, and investor ecosystem. We know what makes startups successful in ANZ.'
    },
    {
      title: 'Flexible Time Zone Coverage',
      description: 'We work across AU/NZ time zones and can overlap with your team. We understand the unique challenges of building in the region.'
    },
    {
      title: 'Global Connection',
      description: 'We help ANZ startups expand to US, Asia, and Europe. We understand market entry, localization, and international scaling.'
    },
    {
      title: 'Deep Tech Expertise',
      description: 'We\'ve worked with Australia\'s leading tech companies and startups. We know the talent market, challenges, and opportunities.'
    }
  ];

  const locations = [
    {
      title: 'Sydney',
      description: 'Australia\'s startup capital. We work with companies across fintech, healthtech, and enterprise software in Sydney.'
    },
    {
      title: 'Melbourne',
      description: 'Tech and gaming hub. We support companies in e-commerce, gaming, and software platforms.'
    },
    {
      title: 'Brisbane, Perth & Other Cities',
      description: 'We serve companies across Australia and New Zealand with distributed team support.'
    }
  ];

  const faqs = [
    {
      question: 'Why hire a fractional CTO for an ANZ startup?',
      answer: 'Australia has talented engineers but limited CTO-level experience. A fractional CTO gives you world-class leadership, fundraising credibility, and market expertise at a lower cost than hiring full-time.'
    },
    {
      question: 'Can you help us expand to international markets?',
      answer: 'Yes. We\'ve helped Australian startups scale to the US, Singapore, and Europe. We understand market entry, regulatory differences, and international team building.'
    },
    {
      question: 'Do you understand Australian regulation?',
      answer: 'Yes. We understand Australian regulations including data privacy (Privacy Act), consumer protections, industry-specific compliance, and accounting requirements.'
    },
    {
      question: 'Can you help with fundraising?',
      answer: 'Yes. We help prepare for investor meetings, technical due diligence, and fundraising strategy. We understand Australian VCs and international investor expectations.'
    },
    {
      question: 'What about hiring engineers in Australia?',
      answer: 'We help you recruit, evaluate, and build engineering teams. We understand the Australian tech talent market and can help you build competitively.'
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
            <Link to="/">Locations</Link>
            <span>•</span>
            <span>Australia</span>
          </div>
          <h1 className="page-header__title">Fractional CTO for Australian startups — built for the ANZ market.</h1>
          <p className="page-header__description">
            We understand Australian startup culture, regulation, and ambitions. We help ANZ companies scale locally and expand globally.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats stats--dark">
        <div className="container">
          <div className="stats__grid">
            <div>
              <div className="stat__value">75+</div>
              <div className="stat__label">ANZ-focused projects</div>
            </div>
            <div>
              <div className="stat__value">15+ Years</div>
              <div className="stat__label">In Australian tech</div>
            </div>
            <div>
              <div className="stat__value">$140M+</div>
              <div className="stat__label">ARR created</div>
            </div>
            <div>
              <div className="stat__value">3 Countries</div>
              <div className="stat__label">Helped scale to</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">Why Choose Kompella for ANZ Startups</h2>
          <div className="capabilities-grid">
            {whyChoose.map((item, idx) => (
              <div key={idx} className="capability-card">
                <h3 className="capability-card__title">{item.title}</h3>
                <p className="capability-card__text">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="section">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">Cities We Serve</h2>
          <div className="locations-grid">
            {locations.map((location, idx) => (
              <div key={idx} className="location-card">
                <h3 className="location-card__title">{location.title}</h3>
                <p className="location-card__text">{location.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">ANZ Questions?</h2>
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
          <h2 className="cta-section__title">Let's build something great in ANZ.</h2>
          <p className="cta-section__text">We're here to help Australian startups succeed.</p>
          <Link to="/contact" className="btn btn--primary">Get in Touch</Link>
        </div>
      </section>
    </div>
  );
}
