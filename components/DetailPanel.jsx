'use client';

import { aboutData, contactData } from '@/data/seedData';

export default function DetailPanel({ section, item, itemIndex }) {
  if (!item) return null;

  return (
    <div className="detail-panel">
      {section === 'About' && <AboutDetail item={item} index={itemIndex} />}
      {section === 'Projects' && <ProjectDetail item={item} />}
      {section === 'Skills' && <SkillDetail item={item} />}
      {section === 'Experience' && <ExperienceDetail item={item} />}
      {section === 'Contact' && <ContactDetail item={item} />}
    </div>
  );
}

function AboutDetail({ item, index }) {
  if (index === 0) {
    // Main about card
    return (
      <>
        <div className="detail-main">
          <h2 className="detail-title">Chris Gurung</h2>
          <p className="detail-subtitle">Full-Stack Developer</p>
          <p className="detail-description">{aboutData.bio}</p>
          <div className="about-grid">
            {aboutData.highlights.map((h, i) => (
              <div key={i} className="about-stat">
                <div className="about-stat-value">{h.value}</div>
                <div className="about-stat-label">{h.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="detail-side">
          <div className="detail-actions">
            <a href="#contact" className="detail-btn primary">Get in Touch</a>
            <a href="/resume.pdf" className="detail-btn secondary">Download Resume</a>
          </div>
          <div className="detail-info">
            <div className="detail-info-item">
              <span className="detail-info-label">Location</span>
              <span className="detail-info-value">Nepal</span>
            </div>
            <div className="detail-info-item">
              <span className="detail-info-label">Status</span>
              <span className="detail-info-value">Available</span>
            </div>
            <div className="detail-info-item">
              <span className="detail-info-label">Focus</span>
              <span className="detail-info-value">Web Apps</span>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Tech stack item
  return (
    <div className="detail-main">
      <h2 className="detail-title">{item.title}</h2>
      <p className="detail-subtitle">Technology in my stack</p>
      <p className="detail-description">
        Part of my core technology toolkit. I use {item.title} in professional and personal projects to build performant, scalable applications.
      </p>
    </div>
  );
}

function ProjectDetail({ item }) {
  return (
    <>
      <div className="detail-main">
        <h2 className="detail-title">{item.title}</h2>
        <p className="detail-subtitle">{item.subtitle}</p>
        <p className="detail-description">{item.description}</p>
        <div className="detail-tags">
          {item.tags?.map((tag) => (
            <span key={tag} className="detail-tag">{tag}</span>
          ))}
        </div>
      </div>
      <div className="detail-side">
        <div className="detail-actions">
          <button className="detail-btn primary">View Project</button>
          <button className="detail-btn secondary">Source Code</button>
        </div>
        <div className="detail-info">
          <div className="detail-info-item">
            <span className="detail-info-label">Year</span>
            <span className="detail-info-value">{item.year}</span>
          </div>
          <div className="detail-info-item">
            <span className="detail-info-label">Type</span>
            <span className="detail-info-value">Full-Stack</span>
          </div>
          <div className="detail-info-item">
            <span className="detail-info-label">Status</span>
            <span className="detail-info-value">Completed</span>
          </div>
        </div>
      </div>
    </>
  );
}

function SkillDetail({ item }) {
  return (
    <>
      <div className="detail-main">
        <h2 className="detail-title">{item.title}</h2>
        <p className="detail-subtitle">{item.subtitle}</p>
        <div className="skill-bars">
          {item.skills?.map((skill) => (
            <div key={skill.name} className="skill-bar-item">
              <div className="skill-bar-header">
                <span className="skill-bar-name">{skill.name}</span>
                <span className="skill-bar-level">{skill.level}%</span>
              </div>
              <div className="skill-bar-track">
                <div
                  className="skill-bar-fill"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="detail-side">
        <div className="detail-info">
          <div className="detail-info-item">
            <span className="detail-info-label">Category</span>
            <span className="detail-info-value">{item.title}</span>
          </div>
          <div className="detail-info-item">
            <span className="detail-info-label">Skills</span>
            <span className="detail-info-value">{item.skills?.length || 0}</span>
          </div>
        </div>
      </div>
    </>
  );
}

function ExperienceDetail({ item }) {
  return (
    <>
      <div className="detail-main">
        <h2 className="detail-title">{item.title}</h2>
        <p className="detail-subtitle">{item.subtitle}</p>
        <p className="detail-description">{item.description}</p>
        <div className="detail-tags">
          {item.tags?.map((tag) => (
            <span key={tag} className="detail-tag">{tag}</span>
          ))}
        </div>
      </div>
      <div className="detail-side">
        <div className="detail-info">
          <div className="detail-info-item">
            <span className="detail-info-label">Period</span>
            <span className="detail-info-value">{item.period}</span>
          </div>
          <div className="detail-info-item">
            <span className="detail-info-label">Role</span>
            <span className="detail-info-value">{item.title?.split(' ').slice(0, 2).join(' ')}</span>
          </div>
        </div>
      </div>
    </>
  );
}

function ContactDetail({ item }) {
  const contactLinks = {
    'contact-email': { icon: '📧', label: 'Email', value: contactData.email, href: `mailto:${contactData.email}` },
    'contact-github': { icon: '💻', label: 'GitHub', value: 'chrisgurung', href: contactData.github },
    'contact-linkedin': { icon: '💼', label: 'LinkedIn', value: 'chrisgurung', href: contactData.linkedin },
    'contact-twitter': { icon: '🐦', label: 'Twitter', value: '@chrisgurung', href: contactData.twitter },
  };

  const link = contactLinks[item.id];

  if (!link) return null;

  return (
    <div className="detail-main">
      <h2 className="detail-title">{link.label}</h2>
      <p className="detail-subtitle">{link.value}</p>
      <div className="contact-links">
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <span className="contact-link-icon">{link.icon}</span>
          <span>Open {link.label}</span>
        </a>
      </div>
      <p className="detail-description" style={{ marginTop: 24 }}>
        Feel free to reach out! I&apos;m always open to discussing new projects, creative ideas, or opportunities.
      </p>
    </div>
  );
}
