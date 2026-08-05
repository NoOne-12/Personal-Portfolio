import React from "react";
import { Code2, ArrowUp, Github, Linkedin, Twitter } from "lucide-react";
import { portfolioData } from "../../data/portfolioData";
import styles from "./Footer.module.css";

export default function Footer() {
  const { personalInfo } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          {/* Brand Info */}
          <div className={styles.brandCol}>
            <a href="#hero" className={styles.logo}>
              <Code2 size={24} style={{ color: "var(--accent-primary)" }} />
              <span>
                <span className="gradient-text">NG</span>
              </span>
            </a>

            <p className={styles.brandDesc}>
              Designing and developing modern web applications with focus on
              performance, accessibility, and delightful user experiences.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className={styles.colTitle}>Navigation</h4>
            <ul className={styles.linkList}>
              <li>
                <a href="#hero" className={styles.footerLink}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className={styles.footerLink}>
                  About Me
                </a>
              </li>
              <li>
                <a href="#experience" className={styles.footerLink}>
                  Experience
                </a>
              </li>
              <li>
                <a href="#skills" className={styles.footerLink}>
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className={styles.footerLink}>
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className={styles.footerLink}>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Connections */}
          <div>
            <h4 className={styles.colTitle}>Social Presence</h4>
            <div className={styles.socialRow}>
              <a
                href={personalInfo.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className={styles.socialBtn}
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={personalInfo.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className={styles.socialBtn}
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={personalInfo.socialLinks.twitter}
                target="_blank"
                rel="noreferrer"
                className={styles.socialBtn}
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to top */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} NG. All rights reserved. Built with
            React & CSS Modules.
          </p>

          <button
            onClick={scrollToTop}
            className={styles.scrollTopBtn}
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
