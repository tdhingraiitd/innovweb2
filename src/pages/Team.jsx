import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Team() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const teamMembers = [
    {
      initials: 'VK',
      name: 'Vikram Kompella',
      role: 'Founder & Fractional CTO',
      bio: 'Serial founder with 15+ years in tech. Built and scaled 75+ products. Previously founded two SaaS companies, one acquired for $35M.'
    },
    {
      initials: 'AK',
      name: 'Asha Kumar',
      role: 'Fractional CPO',
      bio: 'Product leader with experience at unicorns and early-stage startups. Shipped products used by 5M+ users. Expertise in go-to-market and scaling.'
    },
    {
      initials: 'RJ',
      name: 'Raj Joshi',
      role: 'Senior Engineering Lead',
      bio: 'Full-stack engineer with deep expertise in scalable architecture. Built payment systems and multi-tenant SaaS platforms handling 1B+ transactions.'
    },
    {
      initials: 'MP',
      name: 'Meera Patel',
      role: 'Healthcare Tech Specialist',
      bio: 'Built HIPAA-compliant healthcare platforms. Former CTO at healthcare startup. Deep knowledge of regulations, EHR integrations, and clinical workflows.'
    },
    {
      initials: 'SC',
      name: 'Sam Chen',
      role: 'Fintech & Security',
      bio: 'Security architect with experience at banks and fintech companies. Expertise in PCI compliance, payment systems, and financial infrastructure.'
    },
    {
      initials: 'NP',
      name: 'Neha Patel',
      role: 'VP Product & Operations',
      bio: 'Operations and product expert. Managed teams and helped companies scale from 10 to 500 people. Expertise in GTM and organizational structure.'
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
            <span>Team</span>
          </div>
          <h1 className="page-header__title">The team behind the work.</h1>
          <p className="page-header__description">
            Experienced operators and builders. We've shipped products, scaled teams, and helped companies reach IPO.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="section">
        <div className="container">
          <div className="team-grid">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="team-card">
                <div className="team-card__photo">{member.initials}</div>
                <h3 className="team-card__name">{member.name}</h3>
                <div className="team-card__role">{member.role}</div>
                <p className="team-card__bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-divider"></div>
          <h2 className="section-title">Our Philosophy</h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-light)', lineHeight: '1.8', marginBottom: '24px', maxWidth: '700px' }}>
            We believe in hands-on leadership. We ship products, not reports. We mentor teams, not manage from above. We care about your success as much as you do.
          </p>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-light)', lineHeight: '1.8', maxWidth: '700px' }}>
            Every team member brings direct experience building products, scaling teams, and navigating growth. We've been where you are. We know the challenges.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section cta-section--dark">
        <div className="container">
          <h2 className="cta-section__title">Want to work with us?</h2>
          <p className="cta-section__text">Let's talk about what you're building and how we can help.</p>
          <Link to="/contact" className="btn btn--primary">Get in Touch</Link>
        </div>
      </section>
    </div>
  );
}
