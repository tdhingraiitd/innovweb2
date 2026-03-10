import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function US() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whyChoose = [
    {
      title: 'US Market Expertise',
      description: 'We understand US market dynamics, investor expectations, and regulatory requirements across industries from healthcare to fintech.'
    },
    {
      title: 'Investor Relations Ready',
      description: 'We help you prepare for investor meetings, due diligence, and fundraising. We communicate your technical vision in investor-friendly terms.'
    },
    {
      title: 'Experienced with US Scaling',
      description: 'We\'ve scaled companies from Series A to IPO. We understand US growth markets, competitive dynamics, and expansion strategies.'
    },
    {
      title: 'Flexible Engagement',
      description: 'Whether you need US-time availability, on-site presence, or distributed teams, we can work within your constraints.'
    }
  ];

  const locations = [
    {
      title: 'San Francisco Bay Area',
      description: 'The epicenter of tech and venture capital. We work with startups across healthcare, fintech, and SaaS.'
    },
    {
      title: 'New York',
      description: 'Financial services and fintech hub. We support companies in payments, lending, and enterprise software.'
    },
    {
      title: 'Austin & Other Tech Hubs',
      description: 'We serve companies across the US from Austin to Denver to Miami, with flexible time zone coverage.'
    }
  ];

  const faqs = [
    {
      question: 'Why hire a fractional CTO for a US startup?',
      answer: 'You get experienced technical leadership without the $300K+ salary, benefits, and overhead of a full-time CTO. Perfect for pre-seed, seed, and Series A companies that need credibility and execution.'
    },
    {
      question: 'Can you help with investor presentations?',
      answer: 'Yes. We help you articulate your technology, prepare for due diligence, and address investor concerns. We\'ve guided multiple companies through fundraising processes.'
    },
    {
      question: 'What if we need on-site presence?',
      answer: 'We can arrange on-site time in SF, NY, or other US cities. We\'re flexible with scheduling and can work full US business hours when needed.'
    },
    {
      question: 'Do you understand healthcare regulations?',
      answer: 'Yes. We have deep healthcare experience including HIPAA compliance, FDA requirements, and healthcare business dynamics.'
    },
    {
      question: 'Can you help with M&A or acquisition?',
      answer: 'Yes. We conduct technical due diligence, help with integration planning, and support transition periods during acquisitions.'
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
            <span>US</span>
          </div>
          <h1 className="page-header__title">Fractional CTO for US startups — experienced with venture funding and scaling.</h1>
          <p className="page-header__description">
            We understand US markets, investor expectations, and what it takes to scale from early stage to Series A and beyond.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats stats--dark">
        <div className="container">
          <div className="stats__grid">
            <div>
              <div className="stat__value">75+</div>
              <div className="stat__label">US-focused companies</div>
            </div>
            <div>
              <div className="stat__value">15+ Years</div>
              <div className="stat__label">In US markets</div>
            </div>
            <div>
              <div className="stat__value">$140M+</div>
              <div className="stat__label">ARR built</div>
            </div>
            <div>
              <div className="stat__value">IPO</div>
              <div className="stat__label">Guided to listing</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">Why Choose Kompella for US Startups</h2>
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
          <h2 className="section-title">Where We Work</h2>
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
          <h2 className="section-title">US Startup Questions?</h2>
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
          <h2 className="cta-section__title">Let's build something great.</h2>
          <p className="cta-section__text">We're ready to help your US startup scale.</p>
          <Link to="/contact" className="btn btn--primary">Book a Strategy Call</Link>
        </div>
      </section>
    </div>
  );
}
