import React from 'react';
import { Download, Code2, Cpu, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import styles from './About.module.css';

export default function About() {
  const { personalInfo, stats } = portfolioData;

  return (
    <section id="about" className={styles.aboutSection}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Get To Know Me</span>
          <h2 className="section-title">
            Passionate About Software That <span className="gradient-text">Makes An Impact</span>
          </h2>
          <p className="section-description">
            Combining rigorous software architecture with thoughtful user interface design to solve real-world problems.
          </p>
        </div>

        <div className={styles.aboutGrid}>
          {/* Bio Text Card */}
          <div className={styles.bioCard}>
            <h3 className={styles.bioTitle}>
              Building Real-World Software Since <span className="gradient-text">2023</span>
            </h3>

            {personalInfo.bioLong.map((paragraph, index) => (
              <p key={index} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}

            <div className={styles.actionRow}>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.downloadBtn}
              >
                <Download size={18} />
                <span>View / Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Stats & Values */}
          <div>
            {/* Stats Grid */}
            <div className={styles.statsGrid}>
              {stats.map((stat, idx) => (
                <div key={idx} className={styles.statCard}>
                  <div className={styles.statNumber}>{stat.number}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Core Pillars */}
            <div className={styles.valueCards}>
              <div className={styles.valueItem}>
                <div className={styles.valueIcon}>
                  <Code2 size={22} />
                </div>
                <div>
                  <h4 className={styles.valueTitle}>Clean & Maintainable Code</h4>
                  <p className={styles.valueDesc}>
                    Writing modular, strictly typed, self-documenting code with comprehensive test coverage.
                  </p>
                </div>
              </div>

              <div className={styles.valueItem}>
                <div className={styles.valueIcon}>
                  <Sparkles size={22} />
                </div>
                <div>
                  <h4 className={styles.valueTitle}>Pixel-Perfect UI/UX</h4>
                  <p className={styles.valueDesc}>
                    Creating intuitive component hierarchies, fluid animations, and micro-interactions.
                  </p>
                </div>
              </div>

              <div className={styles.valueItem}>
                <div className={styles.valueIcon}>
                  <Cpu size={22} />
                </div>
                <div>
                  <h4 className={styles.valueTitle}>Performance First</h4>
                  <p className={styles.valueDesc}>
                    Optimizing Lighthouse Core Web Vitals, memory management, and initial load times.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
