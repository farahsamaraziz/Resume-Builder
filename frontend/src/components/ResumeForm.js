import React, { useState } from 'react';

function ResumeForm({ resumeData, setResumeData }) {
  // The Skills input keeps its own raw text so the user can type freely
  // (including trailing commas/spaces mid-word) without the field fighting
  // back on every keystroke. The parsed array in resumeData.skills is what
  // actually feeds the live preview and PDF export.
  const [skillsInput, setSkillsInput] = useState((resumeData.skills || []).join(', '));

  const updatePersonal = (field, value) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const updateSummary = (value) => {
    setResumeData((prev) => ({ ...prev, summary: value }));
  };

  const updateSkills = (value) => {
    setSkillsInput(value);
    const skills = value
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    setResumeData((prev) => ({ ...prev, skills }));
  };

  // --- Experience ---
  const addExperience = () => {
    setResumeData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        { role: '', company: '', location: '', startDate: '', endDate: '', bullets: [''] },
      ],
    }));
  };

  const updateExperience = (index, field, value) => {
    setResumeData((prev) => {
      const experience = [...prev.experience];
      experience[index] = { ...experience[index], [field]: value };
      return { ...prev, experience };
    });
  };

  const updateExperienceBullets = (index, value) => {
    const bullets = value.split('\n').filter((b) => b.trim() !== '');
    updateExperience(index, 'bullets', bullets);
  };

  const removeExperience = (index) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index),
    }));
  };

  // --- Education ---
  const addEducation = () => {
    setResumeData((prev) => ({
      ...prev,
      education: [...prev.education, { degree: '', school: '', startYear: '', endYear: '', gpa: '' }],
    }));
  };

  const updateEducation = (index, field, value) => {
    setResumeData((prev) => {
      const education = [...prev.education];
      education[index] = { ...education[index], [field]: value };
      return { ...prev, education };
    });
  };

  const removeEducation = (index) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  // --- Projects ---
  const addProject = () => {
    setResumeData((prev) => ({
      ...prev,
      projects: [...prev.projects, { name: '', description: '' }],
    }));
  };

  const updateProject = (index, field, value) => {
    setResumeData((prev) => {
      const projects = [...prev.projects];
      projects[index] = { ...projects[index], [field]: value };
      return { ...prev, projects };
    });
  };

  const removeProject = (index) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="resume-form">
      <section className="form-section">
        <h2>Personal Info</h2>
        <div className="form-grid">
          <input placeholder="Full Name" value={resumeData.personalInfo.fullName}
            onChange={(e) => updatePersonal('fullName', e.target.value)} />
          <input placeholder="Title (e.g. CS Intern)" value={resumeData.personalInfo.title}
            onChange={(e) => updatePersonal('title', e.target.value)} />
          <input placeholder="Email" value={resumeData.personalInfo.email}
            onChange={(e) => updatePersonal('email', e.target.value)} />
          <input placeholder="Phone" value={resumeData.personalInfo.phone}
            onChange={(e) => updatePersonal('phone', e.target.value)} />
          <input placeholder="Location" value={resumeData.personalInfo.location}
            onChange={(e) => updatePersonal('location', e.target.value)} />
          <input placeholder="LinkedIn / Portfolio URL" value={resumeData.personalInfo.linkedin}
            onChange={(e) => updatePersonal('linkedin', e.target.value)} />
        </div>
      </section>

      <section className="form-section">
        <h2>Summary</h2>
        <textarea
          placeholder="A brief 2-3 sentence summary about yourself..."
          value={resumeData.summary}
          onChange={(e) => updateSummary(e.target.value)}
          rows={3}
        />
      </section>

      <section className="form-section">
        <h2>Skills</h2>
        <input
          placeholder="Comma-separated, e.g. HTML, CSS, JavaScript, React"
          value={skillsInput}
          onChange={(e) => updateSkills(e.target.value)}
        />
        {resumeData.skills.length > 0 && (
          <div className="skills-chip-row">
            {resumeData.skills.map((skill, i) => (
              <span className="skill-chip" key={`${skill}-${i}`}>{skill}</span>
            ))}
          </div>
        )}
      </section>

      <section className="form-section">
        <div className="section-header">
          <h2>Experience</h2>
          <button type="button" onClick={addExperience} className="add-btn">+ Add</button>
        </div>
        {resumeData.experience.map((exp, i) => (
          <div key={i} className="entry-card">
            <div className="form-grid">
              <input placeholder="Role" value={exp.role} onChange={(e) => updateExperience(i, 'role', e.target.value)} />
              <input placeholder="Company" value={exp.company} onChange={(e) => updateExperience(i, 'company', e.target.value)} />
              <input placeholder="Location" value={exp.location} onChange={(e) => updateExperience(i, 'location', e.target.value)} />
              <input placeholder="Start Date" value={exp.startDate} onChange={(e) => updateExperience(i, 'startDate', e.target.value)} />
              <input placeholder="End Date" value={exp.endDate} onChange={(e) => updateExperience(i, 'endDate', e.target.value)} />
            </div>
            <textarea
              placeholder="One bullet point per line"
              value={(exp.bullets || []).join('\n')}
              onChange={(e) => updateExperienceBullets(i, e.target.value)}
              rows={3}
            />
            <button type="button" onClick={() => removeExperience(i)} className="remove-btn">Remove</button>
          </div>
        ))}
      </section>

      <section className="form-section">
        <div className="section-header">
          <h2>Education</h2>
          <button type="button" onClick={addEducation} className="add-btn">+ Add</button>
        </div>
        {resumeData.education.map((edu, i) => (
          <div key={i} className="entry-card">
            <div className="form-grid">
              <input placeholder="Degree" value={edu.degree} onChange={(e) => updateEducation(i, 'degree', e.target.value)} />
              <input placeholder="School" value={edu.school} onChange={(e) => updateEducation(i, 'school', e.target.value)} />
              <input placeholder="Start Year" value={edu.startYear} onChange={(e) => updateEducation(i, 'startYear', e.target.value)} />
              <input placeholder="End Year" value={edu.endYear} onChange={(e) => updateEducation(i, 'endYear', e.target.value)} />
              <input placeholder="GPA (optional)" value={edu.gpa} onChange={(e) => updateEducation(i, 'gpa', e.target.value)} />
            </div>
            <button type="button" onClick={() => removeEducation(i)} className="remove-btn">Remove</button>
          </div>
        ))}
      </section>

      <section className="form-section">
        <div className="section-header">
          <h2>Projects</h2>
          <button type="button" onClick={addProject} className="add-btn">+ Add</button>
        </div>
        {resumeData.projects.map((proj, i) => (
          <div key={i} className="entry-card">
            <input placeholder="Project Name" value={proj.name} onChange={(e) => updateProject(i, 'name', e.target.value)} />
            <textarea
              placeholder="Short description"
              value={proj.description}
              onChange={(e) => updateProject(i, 'description', e.target.value)}
              rows={2}
            />
            <button type="button" onClick={() => removeProject(i)} className="remove-btn">Remove</button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default ResumeForm;
