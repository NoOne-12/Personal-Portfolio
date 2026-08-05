import React from 'react';
import { Calendar, Briefcase, MapPin } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import styles from './Experience.module.css';

export default function Experience() {
  const { experiences } = portfolioData;

  return (
    <section id="experience" className={styles.experienceSection}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Career Path</span>
          <h2 className="section-title">
            Work Experience & <span className="gradient-text">Milestones</span>
          </h2>
          <p className="section-description">
            A chronological timeline of my professional roles, engineering contributions, and key technical achievements.
          </p>
        </div>

        {/* Timeline Container */}
        <div className={styles.timelineContainer}>
          {experiences.map((exp) => (
            <div key={exp.id} className={styles.timelineItem}>
              <div className={styles.timelineNode} />

              <div className={styles.cardWrapper}>
                <div className={styles.expCard}>
                  {/* Period */}
                  <div className={styles.periodBadge}>
                    <Calendar size={14} />
                    <span>{exp.period}</span>
                  </div>

                  {/* Title & Company */}
                  <h3 className={styles.roleTitle}>{exp.role}</h3>
                  
                  <div className={styles.companyMeta}>
                    <div className={styles.metaItem}>
                      <Briefcase size={15} style={{ color: 'var(--accent-primary)' }} />
                      <span>{exp.company}</span>
                    </div>
                    <span>•</span>
                    <div className={styles.metaItem}>
                      <MapPin size={15} />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <p className={styles.description}>{exp.description}</p>

                  {/* Achievements */}
                  {exp.achievements && (
                    <ul className={styles.achievementsList}>
                      {exp.achievements.map((item, index) => (
                        <li key={index} className={styles.achievementItem}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Tech stack tags */}
                  <div className={styles.techTags}>
                    {exp.techStack.map((tech) => (
                      <span key={tech} className={styles.tag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
