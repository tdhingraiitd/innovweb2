import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Singapore() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whyChoose = [
    {
      title: 'Singapore Base, Regional Reach',
      description: 'We\'re based in Singapore serving companies across Southeast Asia. We understand regulatory frameworks, market dynamics, and cultural nuances of the region.'
    },
    {
      title: 'Startup Ecosystem Expertise',
      description: 'We\'re plugged into Singapore\'s vibrant startup ecosystem. We know investors, accelerators, and the best talent in the region.'
    },
    {
      title: 'Global Credibility',
      description: 'Singapore is a global tech hub. Having a CTO based in Singapore adds credibility with international investors and customers.'
    },
    {
      title: 'Cross-border Operations',
      description: 'We help companies navigate ASEAN regulations, hiring across multiple countries, and regional expansion strategies.'
    }
  ];

  const locations = [
    {
      title: 'Singapore City',
      description: 'The financial and tech heart of Southeast Asia. We work with fintech, healthtech, and enterprise companies in Singapore.'
    },
    {
      title: 'Southeast Asia',
      description: 'We serve companies across Thailand, Vietnam, Indonesia, and Malaysia. We understand regional dynamics and opportunities.'
    },
    {
      title: 'Australia & NZ',
      description: 'Close ties to the Oceania region. We help companies expand from Southeast Asia to Australia and New Zealand.'
    }
  ];

  const faqs = [
    {
      question: 'Why Singapore for a fractional CTO?',
      answer: 'Singapore is a global financial hub with top tech talent. Having a Singapore-based CTO lends credibility, opens doors with regional VCs and enterprises, and provides Asia-Pacific coverage for your business.'
    },
    {
      question: 'Can you help with cross-border hiring?',
      answer: 'Yes. We help companies build engineering teams across Singapore, Malaysia, Thailand, Vietnam, and other ASEAN countries. We navigate employment law, compliance, and cultural differences.'
    },
    {
      question: 'Do you understand fintech in Singapore?',
      answer: 'Yes. Singapore is a fintech hub. We understand MAS regulations, payment systems, and the regulatory landscape for fintech companies.'
    },
    {
      question: 'Can you help us expand to ASEAN?',
      answer: 'Yes. We help companies expand to Thailand, Vietnam, Indonesia, and other ASEAN countries. We understand market entry, regulatory requirements, and localization challenges.'
    },
    {
      question: 'What about compliance and regulations?',
      answer: 'We understand Singapore\'s regulatory framework including PDPA, MAS requirements, and employment law. We also help navigate ASEAN regulations for regional expansion.'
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
            <span>Singapore</span>
          </div>
          <h1 className="page-header__title">Fractional CTO services for Asia-Pacific startups — based in Singapore.</h1>
          <p className="page-header__description">
            We're part of Singapore's startup ecosystem and serve companies across Southeast Asia. We understand regional regulations, investors, and expansion opportunities.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats stats--dark">
        <div className="container">
          <div className="stats__grid">
            <div>
              <div className="stat__value">75+</div>
              <div className="stat__label">Products shipped</div>
            </div>
            <div>
              <div className="stat__value">15+ Years</div>
              <div className="stat__label">In Asia-Pacific</div>
            </div>
            <div>
              <div className="stat__value">$140M+</div>
              <div className="stat__label">ARR created</div>
            </div>
            <div>
              <div className="stat__value">7 Countries</div>
              <div className="stat__label">Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">Why Choose Kompella for Asia-Pacific</h2>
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
          <h2 className="section-title">Our Reach</h2>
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
          <h2 className="section-title">Singapore & APAC Questions?</h2>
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
          <h2 className="cta-section__title">Let's build in Southeast Asia.</h2>
          <p className="cta-section__text">We're here to help Asia-Pacific startups succeed.</p>
          <Link to="/contact" className="btn btn--primary">Get in Touch</Link>
        </div>
      </section>
    </div>
  );
}
