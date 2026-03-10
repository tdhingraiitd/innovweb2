import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Careers() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const positions = [
    {
      title: 'Senior Full-Stack Engineer',
      level: 'Senior',
      location: 'Remote',
      type: 'Full-time'
    },
    {
      title: 'Product Manager',
      level: 'Mid-Level',
      location: 'Remote',
      type: 'Full-time'
    },
    {
      title: 'Machine Learning Engineer',
      level: 'Senior',
      location: 'Remote',
      type: 'Full-time'
    },
    {
      title: 'Healthcare Solutions Architect',
      level: 'Senior',
      location: 'Remote',
      type: 'Full-time'
    },
    {
      title: 'Product Designer',
      level: 'Mid-Level',
      location: 'Remote',
      type: 'Full-time'
    },
    {
      title: 'DevOps Engineer',
      level: 'Mid-Level',
      location: 'Remote',
      type: 'Full-time'
    }
  ];

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/about/who-we-are">About</Link>
            <span>/</span>
            <span>Careers</span>
          </div>
          <h1 className="page-header__title">Join Our Team</h1>
          <p className="page-header__description">
            We're looking for talented, passionate people who want to deliver innovation that drives impact.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Open Positions</h2>
          <div className="case-studies-grid">
            {positions.map((position, idx) => (
              <div key={idx} className="case-study-card">
                <div className="case-study-card__content">
                  <div className="case-study-card__tags">
                    <span className="case-study-card__tag">{position.level}</span>
                    <span className="case-study-card__tag--industry case-study-card__tag">{position.type}</span>
                  </div>
                  <h3 className="case-study-card__title">{position.title}</h3>
                  <p className="case-study-card__description" style={{ marginBottom: '16px' }}>
                    {position.location}
                  </p>
                  <div className="case-study-card__link">View Position →</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Our Culture</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">Excellence</h3>
              <p className="capability-card__text">
                We maintain high standards in everything we do. Quality, attention to detail, and continuous improvement are core to our culture.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Collaboration</h3>
              <p className="capability-card__text">
                We work together as a team. Your ideas and perspectives matter, and we value diverse viewpoints and experiences.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Growth Mindset</h3>
              <p className="capability-card__text">
                We invest in your development. Learn from experienced mentors, tackle diverse challenges, and grow your skills.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Ownership</h3>
              <p className="capability-card__text">
                You own your work. We trust you to make decisions, take initiative, and drive results.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Impact Focus</h3>
              <p className="capability-card__text">
                We measure success by the impact we create. Work on projects that matter and drive real change.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Work-Life Balance</h3>
              <p className="capability-card__text">
                Flexible work arrangements, reasonable hours, and a culture that respects your personal time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Benefits & Perks</h2>
          <div className="engagement-grid">
            <div className="engagement-card">
              <h3 className="engagement-card__title">Competitive Compensation</h3>
              <p className="engagement-card__text">
                Competitive salary and equity package reflecting your experience and contributions.
              </p>
            </div>
            <div className="engagement-card">
              <h3 className="engagement-card__title">Health & Wellness</h3>
              <p className="engagement-card__text">
                Comprehensive health insurance, wellness programs, and mental health support.
              </p>
            </div>
            <div className="engagement-card">
              <h3 className="engagement-card__title">Professional Development</h3>
              <p className="engagement-card__text">
                Training budget, conference attendance, and continuous learning opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Ready to make an impact?</h2>
          <p className="cta-section__text">
            Apply now or get in touch to learn more about opportunities at Innovlogic.
          </p>
          <div className="hero__actions">
            <button className="btn btn--primary">
              Apply Now
              <span className="btn-arrow">→</span>
            </button>
            <Link to="/contact" className="btn btn--outline">Get in Touch</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
