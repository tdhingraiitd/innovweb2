import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Team() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const team = [
    {
      name: 'Sarah Chen',
      role: 'CEO & Founder',
      bio: 'Former VP of Product at scaling fintech startup. Built 20+ products from concept to market.'
    },
    {
      name: 'James Rodriguez',
      role: 'CTO & Founder',
      bio: 'Led engineering at multiple exits. Expert in scalable architecture and team building.'
    },
    {
      name: 'Priya Patel',
      role: 'VP of Operations',
      bio: 'Experienced ops leader with track record of optimizing processes and scaling teams.'
    },
    {
      name: 'Michael Park',
      role: 'Senior Solutions Architect',
      bio: 'Healthcare technology expert with 10+ years building compliant medical systems.'
    },
    {
      name: 'Emma Thompson',
      role: 'Lead Product Designer',
      bio: 'Award-winning designer focused on user research and accessible design systems.'
    },
    {
      name: 'Rajesh Kumar',
      role: 'Head of AI & ML',
      bio: 'Machine learning researcher with expertise in production ML systems and data engineering.'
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
            <span>Team</span>
          </div>
          <h1 className="page-header__title">Meet Our Team</h1>
          <p className="page-header__description">
            Innovlogic is built by experienced technologists and product leaders passionate about building world-class solutions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="team-grid">
            {team.map((member, idx) => (
              <div key={idx} className="team-card">
                <div className="team-card__photo">{member.name.charAt(0)}</div>
                <h3 className="team-card__name">{member.name}</h3>
                <p className="team-card__role">{member.role}</p>
                <p className="team-card__bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Why Join Innovlogic?</h2>
          <div className="capabilities-grid">
            <div className="capability-card">
              <h3 className="capability-card__title">Impactful Work</h3>
              <p className="capability-card__text">
                Work on projects that transform industries and create lasting value for our clients.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Learning Culture</h3>
              <p className="capability-card__text">
                Continuous learning opportunities through diverse projects, mentorship, and professional development.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Collaborative Environment</h3>
              <p className="capability-card__text">
                Work with talented, passionate teammates who care about quality and each other's growth.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Competitive Compensation</h3>
              <p className="capability-card__text">
                Competitive salary, equity, and benefits package reflecting your experience and contributions.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Flexibility</h3>
              <p className="capability-card__text">
                Flexible work arrangements and a culture that values work-life balance.
              </p>
            </div>
            <div className="capability-card">
              <h3 className="capability-card__title">Career Growth</h3>
              <p className="capability-card__text">
                Clear paths for growth and advancement as you expand your skills and impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-section__title">Join the Innovlogic team</h2>
          <p className="cta-section__text">
            View our open positions and join us in delivering innovation that drives impact.
          </p>
          <div className="hero__actions">
            <Link to="/about/careers" className="btn btn--primary">
              View Openings
              <span className="btn-arrow">→</span>
            </Link>
            <button className="btn btn--outline">Get in Touch</button>
          </div>
        </div>
      </section>
    </div>
  );
}
