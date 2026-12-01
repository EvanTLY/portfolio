import { useState, useEffect } from 'react';
import { skills, skillCategories } from '../data/skills';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('frontend');

  return (
    <section
      id="skills"
      className="section"
      aria-labelledby="skills-title"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      <div className="container">
        <header className="section-header">
          <h2 id="skills-title" className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">Technologies I work with</p>
        </header>

        {/* Category Tabs */}
        <div
          className="skill-tabs"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--space-3)',
            justifyContent: 'center',
            marginBottom: 'var(--space-10)',
          }}
          role="tablist"
          aria-label="Skill categories"
        >
          {skillCategories.map((category) => (
            <button
              key={category.key}
              role="tab"
              aria-selected={activeCategory === category.key}
              aria-controls={`skills-panel-${category.key}`}
              id={`skills-tab-${category.key}`}
              onClick={() => setActiveCategory(category.key)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                padding: 'var(--space-2) var(--space-5)',
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--font-medium)',
                borderRadius: 'var(--radius-full)',
                backgroundColor: activeCategory === category.key ? category.color : 'var(--color-bg-tertiary)',
                color: activeCategory === category.key ? 'var(--color-text-inverse)' : 'var(--color-text-secondary)',
                border: '1px solid var(--color-border)',
                transition: 'all var(--transition-fast)',
              }}
            >
              <span style={{ fontSize: '12px' }}>{category.label}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div
          id={`skills-panel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={`skills-tab-${activeCategory}`}
          style={{ animation: 'fadeIn var(--transition-base) ease' }}
        >
          <div className="grid grid-3" style={{ gap: 'var(--space-4)' }}>
            {skills[activeCategory].map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill, index }) {
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), index * 50);
    return () => clearTimeout(timer);
  }, [index]);
  
  return (
    <div
      className="card"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-5)',
        textAlign: 'center',
        gap: 'var(--space-3)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.4s ease, transform 0.4s ease, box-shadow var(--transition-fast)',
        height: '100px',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = visible ? 'translateY(-4px)' : 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
      }}
    >
      <h4 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--font-semibold)', color: 'var(--color-text-primary)', textAlign: 'center' }}>
        {skill.name}
      </h4>
    </div>
  );
}