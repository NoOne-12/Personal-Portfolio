import React, { useState } from 'react';
import { Layout, Server, Wrench, UserCheck, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import styles from './Skills.module.css';

const iconMap = {
  Layout: Layout,
  Server: Server,
  Wrench: Wrench,
  UserCheck: UserCheck,
};

export default function Skills() {
  const { skillCategories } = portfolioData;
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id);

  const currentCategoryObj = skillCategories.find(
    (cat) => cat.id === activeCategory
  ) || skillCategories[0];

  return (
    <section id="skills" className={styles.skillsSection}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Technical Expertise</span>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Competencies</span>
          </h2>
          <p className="section-description">
            A comprehensive overview of my technical stack, frameworks, tools, and professional practices.
          </p>
        </div>

        {/* Category Switcher Tabs */}
        <div className={styles.categoryTabs}>
          {skillCategories.map((cat) => {
            const IconComponent = iconMap[cat.icon] || Layout;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                className={`${styles.tabBtn} ${isActive ? styles.activeTab : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <IconComponent size={18} />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Progress Cards Grid */}
        <div className={styles.skillsGrid}>
          {currentCategoryObj.skills.map((skill) => (
            <div key={skill.name} className={styles.skillCard}>
              <div className={styles.skillHeader}>
                <div className={styles.skillName}>
                  <CheckCircle2 size={18} style={{ color: 'var(--accent-primary)' }} />
                  <span>{skill.name}</span>
                </div>
                <span className={styles.percentage}>{skill.level}%</span>
              </div>

              <div className={styles.progressTrack}>
                <div
                  className={styles.progressBar}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Categories Overview Footprint */}
        <div className={styles.categoryOverview}>
          {skillCategories.map((cat) => {
            const IconComponent = iconMap[cat.icon] || Layout;
            return (
              <div
                key={cat.id}
                className={styles.overviewCard}
                onClick={() => setActiveCategory(cat.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className={styles.overviewIcon}>
                  <IconComponent size={28} />
                </div>
                <h4 className={styles.overviewTitle}>{cat.title}</h4>
                <p className={styles.overviewBadgeCount}>
                  {cat.skills.length} Core Skill Sets
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
