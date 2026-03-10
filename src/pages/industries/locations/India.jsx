import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function India() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whyChoose = [
    {
      title: 'India-based, Global Experience',
      description: 'We\'re based in Hyderabad but have worked with companies across US, EU, Singapore, and Australia. We understand both local and global markets.'
    },
    {
      title: 'Cost-effective Senior Leadership',
      description: 'Get world-class CTO expertise at a fraction of the cost of hiring full-time in the US or Europe.'
    },
    {
      title: 'Bridge to Global Markets',
      description: 'We help Indian startups expand to global markets. We understand regulatory, cultural, and operational differences.'
    },
    {
      title: 'Hiring & Team Building',
      description: 'We have deep networks in India\'s tech ecosystem. We can help you build talented engineering teams in Bangalore, Hyderabad, and Mumbai.'
    }
  ];

  const locations = [
    {
      title: 'Hyderabad',
      description: 'Our home base. We work with companies across health-tech, fintech, and SaaS in Hyderabad\'s vibrant startup ecosystem.'
    },
    {
      title: 'Bangalore',
      description: 'Tech capital of India. We collaborate with companies building the next generation of Indian startups.'
    },
    {
      title: 'Mumbai & Pune',
      description: 'Growing startup hubs. We support companies in fintech, logistics, and enterprise software.'
    },
    {
      title: 'Delhi NCR',
      description: 'India\'s largest startup ecosystem. We work with founders and companies at all stages.'
    }
  ];

  const faqs = [
    {
      question: 'Why hire a fractional CTO in India?',
      answer: 'Cost-effectiveness combined with quality. You get experienced leadership at 40-50% of US costs, plus understanding of Indian markets and talent pools. Perfect for startups bootstrapping or between funding rounds.'
    },
    {
      question: 'Can you work across time zones?',
      answer: 'Yes. We\'re flexible with time zones. We typically work overlap hours with US/EU companies and can adjust schedules as needed.'
    },
    {
      question: 'How is the tech talent market in India?',
      answer: 'Excellent. India has deep talent in engineering, data science, and product. We can help you recruit, evaluate, and build teams. We also understand cost vs. quality trade-offs.'
    },
    {
      question: 'Do you help with regulatory/compliance in India?',
      answer: 'Yes. We understand Indian regulations, labor laws, tax compliance, and data residency requirements. We help you navigate these intelligently.'
    },
    {
      question: 'Can you help us expand to global markets?',
      answer: 'Yes. We\'ve helped Indian companies scale to the US, EU, and Singapore. We understand market entry, localization, and regulatory differences.'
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
            <span>India</span>
          </div>
          <h1 className="page-header__title">Fractional CTO services for Indian startups — built by operators in Hyderabad.</h1>
          <p className="page-header__description">
            We're part of India's startup ecosystem. We understand your markets, your challenges, and your ambitions to go global.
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
              <div className="stat__label">In Indian tech</div>
            </div>
            <div>
              <div className="stat__value">$140M+</div>
              <div className="stat__label">ARR created</div>
            </div>
            <div>
              <div className="stat__value">5 Countries</div>
              <div className="stat__label">Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">Why Choose Kompella for Indian Startups</h2>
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
          <h2 className="section-title">India Questions?</h2>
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
          <h2 className="cta-section__title">Let's build something great from India.</h2>
          <p className="cta-section__text">We're here to help Indian startups succeed locally and globally.</p>
          <Link to="/contact" className="btn btn--primary">Get in Touch</Link>
        </div>
      </section>
    </div>
  );
}
