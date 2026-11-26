import React from 'react';
import { ArrowRight, Mail, Github, Linkedin, Twitter, Sparkles, Terminal, Code } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import styles from './Hero.module.css';

export default function Hero() {
  const { personalInfo } = portfolioData;

  return (
    <section id="hero" className={styles.heroSection}>
      <div className={styles.glowBg} />

      <div className={`container ${styles.heroGrid}`}>
        {/* Text Content Left */}
        <div>
          <div className={styles.statusBadge}>
            <span className={styles.statusDot}></span>
            <span>{personalInfo.status}</span>
          </div>

          <h1 className={styles.title}>
            Crafting Digital Products with <span className="gradient-text">Precision & Elegance</span>
          </h1>

          <p className={styles.subtitle}>
            {personalInfo.bioShort}
          </p>

          {/* Action CTAs */}
          <div className={styles.ctaGroup}>
            <a href="#projects" className={styles.primaryBtn}>
              <span>View My Work</span>
              <ArrowRight size={18} />
            </a>

            <a href="#contact" className={styles.secondaryBtn}>
              <Mail size={18} />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Media Links */}
          <div className={styles.socialBar}>
            <span className={styles.socialLabel}>Connect with me:</span>
            <a
              href={personalInfo.socialLinks.github}
              target="_blank"
              rel="noreferrer"
              className={styles.socialIcon}
              aria-label="GitHub Profile"
            >
              <Github size={20} />
            </a>
            <a
              href={personalInfo.socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              className={styles.socialIcon}
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={personalInfo.socialLinks.twitter}
              target="_blank"
              rel="noreferrer"
              className={styles.socialIcon}
              aria-label="Twitter Profile"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>

        {/* Visual Graphic Right */}
        <div className={styles.visualWrapper}>
          <div className={styles.avatarRing}>
            <div className={styles.avatarInner}>
              <div className={styles.avatarGraphic}>
                <Code size={48} style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem', opacity: 0.8 }} />
                <span className={styles.avatarInitials}>NG</span>
              </div>
            </div>
          </div>

          {/* Floating Feature Badges */}
          <div className={`${styles.floatingPill} ${styles.pill1}`}>
            <Sparkles size={16} style={{ color: 'var(--accent-primary)' }} />
            <span>JavaScript & ExpressJS</span>
          </div>

          <div className={`${styles.floatingPill} ${styles.pill2}`}>
            <Terminal size={16} style={{ color: 'var(--accent-primary)' }} />
            <span>Flutter & Mobile Dev</span>
          </div>
        </div>
      </div>
    </section>
  );
}
