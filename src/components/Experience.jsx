import { experience, education } from '../data/experience';

export default function Experience() {
  const formatDate = (dateStr) => {
    const [year, month] = dateStr.split('-');
    const date = new Date(year, month - 1);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const getDuration = (start, end, current) => {
    const startDate = new Date(start);
    const endDate = current ? new Date() : new Date(end);
    const diff = endDate - startDate;
    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
    return `${years > 0 ? `${years} yr${years > 1 ? 's' : ''}` : ''} ${months > 0 ? `${months} mo${months > 1 ? 's' : ''}` : ''}`.trim();
  };

  return (
    <section
      id="experience"
      className="section"
      aria-labelledby="experience-title"
      style={{ backgroundColor: 'var(--color-bg-secondary)' }}
    >
      <div className="container">
        <header className="section-header">
          <h2 id="experience-title" className="section-title">Experience</h2>
          <p className="section-subtitle">My professional journey</p>
        </header>

        {/* Work Experience */}
        <div style={{ marginBottom: 'var(--space-16)' }}>
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-semibold)', marginBottom: 'var(--space-8)', color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <svg className="icon-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--color-primary)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Work Experience
          </h3>

          <div style={{ position: 'relative' }}>
            {/* Timeline line */}
            <div style={{ position: 'absolute', left: '20px', top: 0, bottom: 0, width: '2px', backgroundColor: 'var(--color-border)' }} />

            {experience.map((job, index) => (
              <div
                key={job.id}
                className="timeline-item"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '50px 1fr',
                  gap: 'var(--space-6)',
                  paddingBottom: index === experience.length - 1 ? 0 : 'var(--space-10)',
                  position: 'relative',
                }}
              >
                {/* Timeline Dot */}
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      backgroundColor: job.current ? 'var(--color-primary)' : 'var(--color-bg)',
                      border: '3px solid var(--color-primary)',
                      boxShadow: '0 0 0 4px var(--color-bg-secondary)',
                    }}
                  />
                  {job.current && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: 'rgb(37 99 235 / 0.2)',
                        animation: 'pulse 2s ease-in-out infinite',
                      }}
                    />
                  )}
                </div>

                {/* Job Content */}
                <div className="card" style={{ padding: 'var(--space-6)' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                    <div>
                      <h4 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-bold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>
                        {job.position}
                      </h4>
                      <p style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-medium)', fontSize: 'var(--text-sm)' }}>
                        {job.company}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-1)' }}>
                        <svg className="icon-xs" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {formatDate(job.startDate)} - {job.current ? 'Present' : formatDate(job.endDate)}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>
                        <svg className="icon-xs" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        {job.location}
                      </div>
                      {job.current && (
                        <span className="badge badge-success" style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-xs)' }}>
                          Current
                        </span>
                      )}
                    </div>
                  </div>

                  <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.7, marginBottom: 'var(--space-4)' }}>
                    {getDuration(job.startDate, job.endDate, job.current)} • {job.description[0]}
                  </p>

                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
                    {job.description.slice(1).map((desc, i) => (
                      <li key={i} style={{ display: 'flex', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                        <svg className="icon-sm" fill="currentColor" viewBox="0 0 20 20" style={{ flexShrink: 0, marginTop: '2px', color: 'var(--color-primary)' }}>
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {desc}
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                    {job.technologies.map((tech) => (
                      <span key={tech} className="badge" style={{ fontSize: 'var(--text-xs)', backgroundColor: 'rgb(37 99 235 / 0.1)', color: 'var(--color-primary)' }}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Highlights */}
                  {job.highlights && job.highlights.length > 0 && (
                    <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)' }}>
                      <span style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-tertiary)', marginRight: 'var(--space-3)' }}>
                        Highlights:
                      </span>
                      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
                        {job.highlights.join(', ')}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <style jsx>{`
            @keyframes pulse {
              0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
              50% { opacity: 0.2; transform: translate(-50%, -50%) scale(1.3); }
            }
          `}</style>
        </div>

        {/* Education */}
        <div>
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-semibold)', marginBottom: 'var(--space-8)', color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <svg className="icon-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--color-primary)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
            </svg>
            Education
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
            {education.map((edu, index) => (
              <div key={edu.id} className="card" style={{ padding: 'var(--space-6)' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-4)', marginBottom: 'var(--space-3)' }}>
                  <div>
                    <h4 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--font-semibold)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-1)' }}>
                      {edu.degree}
                    </h4>
                    <p style={{ color: 'var(--color-primary)', fontWeight: 'var(--font-medium)', fontSize: 'var(--text-sm)' }}>
                      {edu.institution}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)', marginBottom: 'var(--space-1)' }}>
                      {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>
                      {edu.location}
                    </div>
                  </div>
                </div>

                {edu.description && (
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.6, marginBottom: 'var(--space-3)' }}>
                    {edu.description}
                  </p>
                )}

                {edu.highlights && edu.highlights.length > 0 && (
                  <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                    {edu.highlights.map((highlight) => (
                      <li key={highlight}>
                        <span className="badge" style={{ fontSize: 'var(--text-xs)' }}>
                          {highlight}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}