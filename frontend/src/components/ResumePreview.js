import React from 'react';

function ContactLine({ personalInfo }) {
  const bits = [personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.linkedin].filter(Boolean);
  if (!bits.length) return null;
  return <p className="preview-contact">{bits.join('  |  ')}</p>;
}

function SummaryBlock({ summary }) {
  if (!summary) return null;
  return (
    <div className="preview-section">
      <h3>Summary</h3>
      <p>{summary}</p>
    </div>
  );
}

function SkillsBlock({ skills, label = 'Skills' }) {
  if (!skills.length) return null;
  return (
    <div className="preview-section">
      <h3>{label}</h3>
      <p>{skills.join('   •   ')}</p>
    </div>
  );
}

function ExperienceBlock({ experience }) {
  if (!experience.length) return null;
  return (
    <div className="preview-section">
      <h3>Experience</h3>
      {experience.map((exp, i) => (
        <div key={i} className="preview-entry">
          <div className="preview-entry-title">{exp.role || 'Role'} — {exp.company || 'Company'}</div>
          <div className="preview-entry-meta">
            {exp.startDate} - {exp.endDate || 'Present'} {exp.location && `| ${exp.location}`}
          </div>
          <ul>{(exp.bullets || []).map((b, bi) => <li key={bi}>{b}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

function ProjectsBlock({ projects }) {
  if (!projects.length) return null;
  return (
    <div className="preview-section">
      <h3>Projects</h3>
      {projects.map((proj, i) => (
        <div key={i} className="preview-entry">
          <div className="preview-entry-title">{proj.name || 'Project'}</div>
          {proj.description && <p>{proj.description}</p>}
        </div>
      ))}
    </div>
  );
}

function EducationBlock({ education }) {
  if (!education.length) return null;
  return (
    <div className="preview-section">
      <h3>Education</h3>
      {education.map((edu, i) => (
        <div key={i} className="preview-entry">
          <div className="preview-entry-title">{edu.degree || 'Degree'} — {edu.school || 'Institution'}</div>
          <div className="preview-entry-meta">{edu.startYear} - {edu.endYear} {edu.gpa && `| GPA: ${edu.gpa}`}</div>
        </div>
      ))}
    </div>
  );
}

function ResumePreview({ resumeData, template, onOpenFull }) {
  const { personalInfo, summary, skills, experience, education, projects } = resumeData;

  const handleOpen = () => {
    if (onOpenFull) onOpenFull(template);
  };

  const clickProps = onOpenFull
    ? {
        onClick: handleOpen,
        role: 'button',
        tabIndex: 0,
        title: 'Click to open the full-size preview in a new tab',
        onKeyDown: (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        },
      }
    : {};

  // --- Creative: sidebar layout ---
  if (template === 'creative') {
    return (
      <div className={`resume-preview template-${template} clickable-preview`} {...clickProps}>
        <div className="preview-page preview-sidebar-layout">
          <aside className="preview-sidebar">
            <h1>{personalInfo.fullName || 'Your Name'}</h1>
            {personalInfo.title && <p className="preview-title">{personalInfo.title}</p>}
            {[personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.linkedin].some(Boolean) && (
              <div className="preview-sidebar-block">
                <h4>Contact</h4>
                {[personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.linkedin]
                  .filter(Boolean).map((line, i) => <p key={i}>{line}</p>)}
              </div>
            )}
            {skills.length > 0 && (
              <div className="preview-sidebar-block">
                <h4>Skills</h4>
                {skills.map((s, i) => <p key={i}>• {s}</p>)}
              </div>
            )}
            {education.length > 0 && (
              <div className="preview-sidebar-block">
                <h4>Education</h4>
                {education.map((edu, i) => (
                  <div key={i} style={{ marginBottom: 8 }}>
                    <p style={{ fontWeight: 700 }}>{edu.degree || 'Degree'}</p>
                    <p>{edu.school}</p>
                    <p>{edu.startYear} - {edu.endYear}</p>
                  </div>
                ))}
              </div>
            )}
          </aside>
          <main className="preview-main">
            <SummaryBlock summary={summary} />
            <ExperienceBlock experience={experience} />
            <ProjectsBlock projects={projects} />
          </main>
        </div>
      </div>
    );
  }

  // --- Executive: dark header band ---
  if (template === 'executive') {
    return (
      <div className={`resume-preview template-${template} clickable-preview`} {...clickProps}>
        <div className="preview-page">
          <div className="preview-exec-band">
            <h1>{personalInfo.fullName || 'Your Name'}</h1>
            {personalInfo.title && <p className="preview-title">{personalInfo.title}</p>}
            <ContactLine personalInfo={personalInfo} />
          </div>
          <div className="preview-exec-gold-strip" />
          <div className="preview-exec-body">
            <SummaryBlock summary={summary} />
            <SkillsBlock skills={skills} label="Core Skills" />
            <ExperienceBlock experience={experience} />
            <ProjectsBlock projects={projects} />
            <EducationBlock education={education} />
          </div>
        </div>
      </div>
    );
  }

  // --- Standard: classic / modern / minimal ---
  return (
    <div className={`resume-preview template-${template} clickable-preview`} {...clickProps}>
      <div className="preview-page">
        <div className="preview-header">
          <h1>{personalInfo.fullName || 'Your Name'}</h1>
          {personalInfo.title && <p className="preview-title">{personalInfo.title}</p>}
          <ContactLine personalInfo={personalInfo} />
        </div>
        <SummaryBlock summary={summary} />
        <SkillsBlock skills={skills} />
        <ExperienceBlock experience={experience} />
        <ProjectsBlock projects={projects} />
        <EducationBlock education={education} />
      </div>
    </div>
  );
}

export default ResumePreview;
