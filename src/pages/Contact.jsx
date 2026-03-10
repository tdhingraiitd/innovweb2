import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      company: '',
      service: '',
      message: ''
    });
  };

  return (
    <div>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Contact</span>
          </div>
          <h1 className="page-header__title">Get in Touch</h1>
          <p className="page-header__description">
            Tell us about your project, challenges, and goals. We'll explore how Innovlogic can help drive innovation and impact.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'start' }}>
            {/* Form */}
            <div>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@company.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">What are you interested in?</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="product-consulting">Product Consulting</option>
                    <option value="rapid-prototyping">Rapid Prototyping</option>
                    <option value="agile-development">Agile Development</option>
                    <option value="ai-analytics">AI & Analytics</option>
                    <option value="generative-ai">Generative AI</option>
                    <option value="ehr-integration">EHR Integration</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Tell us about your project</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="What are you building? What challenges are you facing?"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn--primary">Send Message</button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <div className="section-divider"></div>
              <h2 className="section-title" style={{ marginTop: 0 }}>Get in touch</h2>

              <div style={{ marginBottom: '48px' }}>
                <h3 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '12px', textTransform: 'uppercase', color: 'var(--color-accent)' }}>Email</h3>
                <a href="mailto:hello@innovlogic.co" style={{ fontSize: '1.05rem', color: 'var(--color-text)' }}>hello@innovlogic.co</a>
              </div>

              <div style={{ marginBottom: '48px' }}>
                <h3 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '12px', textTransform: 'uppercase', color: 'var(--color-accent)' }}>Headquarters</h3>
                <div style={{ fontSize: '0.95rem', color: 'var(--color-text-light)', lineHeight: '1.8' }}>
                  <div style={{ fontWeight: '500', marginBottom: '6px' }}>San Francisco, CA</div>
                  <div>hello@innovlogic.co</div>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '12px', textTransform: 'uppercase', color: 'var(--color-accent)' }}>Response Time</h3>
                <div style={{ fontSize: '0.95rem', color: 'var(--color-text-light)', lineHeight: '1.8' }}>
                  <div>We respond to inquiries within 24 hours, Monday-Friday.</div>
                </div>
              </div>

              <div style={{ marginTop: '48px', padding: '24px', backgroundColor: 'var(--color-bg-alt)', borderRadius: 'var(--radius-md)' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', lineHeight: '1.6' }}>
                  We typically respond to inquiries within 24 hours. Looking forward to hearing from you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Explore More</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            <div style={{ padding: '24px', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-md)' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '12px' }}>Our Services</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', marginBottom: '16px' }}>
                Learn about our service offerings from Product Consulting to EHR Integration.
              </p>
              <Link to="/services/all" style={{ color: 'var(--color-accent)', fontWeight: '500' }}>View services →</Link>
            </div>

            <div style={{ padding: '24px', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-md)' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '12px' }}>Industries</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', marginBottom: '16px' }}>
                Explore our expertise across healthcare, finance, technology, and more.
              </p>
              <Link to="/industries/all" style={{ color: 'var(--color-accent)', fontWeight: '500' }}>View industries →</Link>
            </div>

            <div style={{ padding: '24px', border: '1px solid var(--color-border-light)', borderRadius: 'var(--radius-md)' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '12px' }}>About Us</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', marginBottom: '16px' }}>
                Learn about Innovlogic, our mission, values, and the team behind the company.
              </p>
              <Link to="/about/who-we-are" style={{ color: 'var(--color-accent)', fontWeight: '500' }}>Learn more →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
