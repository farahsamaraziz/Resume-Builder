// Builds a complete, standalone HTML document for a given template so it can be
// opened in a new browser tab/window at full size (not squeezed into the sidebar
// preview panel). Falls back to sample content when the form is still empty,
// so people can see what a template actually looks like before filling it in.

const SAMPLE_DATA = {
  personalInfo: {
    fullName: 'Alex Morgan',
    title: 'Software Engineering Intern',
    email: 'alex.morgan@email.com',
    phone: '+1 555 0110',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexmorgan',
  },
  summary: 'Motivated computer science student with hands-on experience building full-stack web applications. Passionate about clean code, fast learning, and shipping features that matter.',
  skills: ['JavaScript', 'React', 'Node.js', 'SQL', 'Git'],
  experience: [
    {
      role: 'Software Intern', company: 'BrightPath Labs', location: 'Remote',
      startDate: 'Jun 2025', endDate: 'Aug 2025',
      bullets: ['Built and shipped 3 internal tools used by the data team', 'Reduced API response time by 30% through query optimization'],
    },
  ],
  education: [
    { degree: 'B.Sc. Computer Science', school: 'State University', startYear: '2022', endYear: '2026', gpa: '3.8' },
  ],
  projects: [
    { name: 'Resume Builder', description: 'A full-stack app for generating polished PDF resumes.' },
  ],
};

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hasContent(resumeData) {
  return Boolean(resumeData && resumeData.personalInfo && resumeData.personalInfo.fullName && resumeData.personalInfo.fullName.trim());
}

function contactBits(p) {
  return [p.email, p.phone, p.location, p.linkedin].filter(Boolean).map(esc).join('&nbsp;&nbsp;|&nbsp;&nbsp;');
}

function summaryHtml(summary) {
  if (!summary) return '';
  return `<div class="section"><h3>Summary</h3><p>${esc(summary)}</p></div>`;
}

function skillsHtml(skills, label = 'Skills', sep = '&nbsp;&nbsp;•&nbsp;&nbsp;') {
  if (!skills || !skills.length) return '';
  return `<div class="section"><h3>${esc(label)}</h3><p>${skills.map(esc).join(sep)}</p></div>`;
}

function experienceHtml(experience) {
  if (!experience || !experience.length) return '';
  const items = experience.map((exp) => `
    <div class="entry">
      <div class="entry-title">${esc(exp.role || 'Role')} — ${esc(exp.company || 'Company')}</div>
      <div class="entry-meta">${esc(exp.startDate || '')} - ${esc(exp.endDate || 'Present')}${exp.location ? '&nbsp;&nbsp;|&nbsp;&nbsp;' + esc(exp.location) : ''}</div>
      <ul>${(exp.bullets || []).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    </div>`).join('');
  return `<div class="section"><h3>Experience</h3>${items}</div>`;
}

function projectsHtml(projects) {
  if (!projects || !projects.length) return '';
  const items = projects.map((p) => `
    <div class="entry">
      <div class="entry-title">${esc(p.name || 'Project')}</div>
      ${p.description ? `<p>${esc(p.description)}</p>` : ''}
    </div>`).join('');
  return `<div class="section"><h3>Projects</h3>${items}</div>`;
}

function educationHtml(education) {
  if (!education || !education.length) return '';
  const items = education.map((edu) => `
    <div class="entry">
      <div class="entry-title">${esc(edu.degree || 'Degree')} — ${esc(edu.school || 'Institution')}</div>
      <div class="entry-meta">${esc(edu.startYear || '')} - ${esc(edu.endYear || '')}${edu.gpa ? '&nbsp;&nbsp;|&nbsp;&nbsp;GPA: ' + esc(edu.gpa) : ''}</div>
    </div>`).join('');
  return `<div class="section"><h3>Education</h3>${items}</div>`;
}

const BASE_STYLE = `
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: #e5e7eb;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #1f2937;
  }
  .print-bar {
    position: sticky; top: 0; z-index: 10;
    display: flex; justify-content: center; gap: 10px;
    padding: 14px; background: #111827;
  }
  .print-bar button {
    border: none; border-radius: 8px; padding: 10px 20px; font-weight: 700;
    font-size: 13.5px; cursor: pointer; background: #0d9488; color: #fff;
  }
  .print-bar span { color: #d1d5db; font-size: 13px; align-self: center; }
  .page-wrap { display: flex; justify-content: center; padding: 28px 16px 60px; }
  .page {
    width: 794px; max-width: 100%; min-height: 1123px;
    background: #fff; box-shadow: 0 8px 30px rgba(0,0,0,0.18);
  }
  .section { margin-top: 20px; padding: 0 44px; }
  .section h3 {
    font-size: 13px; text-transform: uppercase; letter-spacing: 0.06em;
    border-bottom: 1.5px solid; padding-bottom: 6px; margin-bottom: 10px;
  }
  .entry { margin-bottom: 14px; }
  .entry-title { font-weight: 700; font-size: 14.5px; }
  .entry-meta { font-size: 12px; color: #6b7280; font-style: italic; margin: 3px 0 6px; }
  .entry ul { margin: 0 0 0 18px; padding: 0; font-size: 13px; }
  .entry p, .section p { font-size: 13px; }
  @media print {
    .print-bar { display: none; }
    body { background: #fff; }
    .page-wrap { padding: 0; }
    .page { box-shadow: none; width: auto; min-height: auto; }
  }
`;

function standardDoc(theme, data) {
  const align = theme.align === 'center' ? 'center' : 'left';
  return `
    <div class="section" style="margin-top:44px; text-align:${align};">
      <h1 style="margin:0; font-size:32px; color:${theme.accent}; font-family:${theme.font};">${esc(data.personalInfo.fullName || 'Your Name')}</h1>
      ${data.personalInfo.title ? `<p style="color:#6b7280; font-style:italic; margin:4px 0;">${esc(data.personalInfo.title)}</p>` : ''}
      <p style="font-size:12.5px; margin:6px 0 0;">${contactBits(data.personalInfo)}</p>
      <div style="height:2px; background:${theme.accent}; margin-top:16px;"></div>
    </div>
    ${summaryHtml(data.summary)}
    ${skillsHtml(data.skills)}
    ${experienceHtml(data.experience)}
    ${projectsHtml(data.projects)}
    ${educationHtml(data.education)}
  `.replace(/<h3>/g, `<h3 style="color:${theme.accent}; border-color:${theme.accent};">`);
}

function sidebarDoc(theme, data) {
  const sideItems = [
    `<h1 style="font-size:22px; margin:0 0 4px;">${esc(data.personalInfo.fullName || 'Your Name')}</h1>`,
    data.personalInfo.title ? `<p style="font-size:13px; font-style:italic; opacity:0.9; margin:0 0 20px;">${esc(data.personalInfo.title)}</p>` : '',
  ].join('');

  const contact = [data.personalInfo.email, data.personalInfo.phone, data.personalInfo.location, data.personalInfo.linkedin].filter(Boolean);
  const contactBlock = contact.length ? `
    <div style="margin-top:18px;">
      <h4 style="font-size:11.5px; text-transform:uppercase; letter-spacing:0.08em; border-bottom:1px solid rgba(255,255,255,0.35); padding-bottom:5px;">Contact</h4>
      ${contact.map((c) => `<p style="font-size:12px; margin:5px 0;">${esc(c)}</p>`).join('')}
    </div>` : '';

  const skillsBlock = data.skills.length ? `
    <div style="margin-top:18px;">
      <h4 style="font-size:11.5px; text-transform:uppercase; letter-spacing:0.08em; border-bottom:1px solid rgba(255,255,255,0.35); padding-bottom:5px;">Skills</h4>
      ${data.skills.map((s) => `<p style="font-size:12px; margin:5px 0;">• ${esc(s)}</p>`).join('')}
    </div>` : '';

  const eduBlock = data.education.length ? `
    <div style="margin-top:18px;">
      <h4 style="font-size:11.5px; text-transform:uppercase; letter-spacing:0.08em; border-bottom:1px solid rgba(255,255,255,0.35); padding-bottom:5px;">Education</h4>
      ${data.education.map((e) => `
        <p style="font-size:12px; margin:8px 0 0; font-weight:700;">${esc(e.degree || 'Degree')}</p>
        <p style="font-size:11.5px; margin:2px 0;">${esc(e.school || '')}</p>
        <p style="font-size:11.5px; margin:0;">${esc(e.startYear || '')} - ${esc(e.endYear || '')}</p>
      `).join('')}
    </div>` : '';

  return `
    <div style="display:flex; min-height:1123px;">
      <aside style="width:34%; background:${theme.accent}; color:#f5f3ff; padding:44px 26px;">
        ${sideItems}${contactBlock}${skillsBlock}${eduBlock}
      </aside>
      <main style="flex:1; padding:44px 36px;">
        ${summaryHtml(data.summary)}
        ${experienceHtml(data.experience)}
        ${projectsHtml(data.projects)}
      </main>
    </div>
  `.replace(/<div class="section"/g, `<div class="section" style="padding:0; margin-top:20px;"`)
   .replace(/<h3>/g, `<h3 style="color:${theme.accent}; border-color:${theme.accent};">`);
}

function executiveDoc(theme, data) {
  return `
    <div style="background:${theme.accent}; color:#fff; padding:38px 44px 20px;">
      <h1 style="margin:0; font-size:32px;">${esc(data.personalInfo.fullName || 'Your Name')}</h1>
      ${data.personalInfo.title ? `<p style="color:${theme.gold}; margin:6px 0 0;">${esc(data.personalInfo.title)}</p>` : ''}
      <p style="font-size:12.5px; color:#e5e7eb; margin:8px 0 0;">${contactBits(data.personalInfo)}</p>
    </div>
    <div style="height:5px; background:${theme.gold};"></div>
    <div style="padding-top:10px;">
      ${summaryHtml(data.summary)}
      ${skillsHtml(data.skills, 'Core Skills')}
      ${experienceHtml(data.experience)}
      ${projectsHtml(data.projects)}
      ${educationHtml(data.education)}
    </div>
  `.replace(/<h3>/g, `<h3 style="color:${theme.gold}; border-color:${theme.gold};">`);
}

const THEME_META = {
  classic: { accent: '#2c3e50', font: "Georgia, 'Times New Roman', serif", layout: 'standard', align: 'center' },
  modern: { accent: '#0d9488', font: 'inherit', layout: 'standard', align: 'left' },
  minimal: { accent: '#111827', font: 'inherit', layout: 'standard', align: 'left' },
  creative: { accent: '#7c3aed', layout: 'sidebar' },
  executive: { accent: '#1a2332', gold: '#b8860b', layout: 'executive' },
};

export function buildResumeHtml(resumeData, template) {
  const theme = THEME_META[template] || THEME_META.classic;
  const data = hasContent(resumeData) ? resumeData : SAMPLE_DATA;
  const isSample = data === SAMPLE_DATA;

  let body;
  if (theme.layout === 'sidebar') body = sidebarDoc(theme, data);
  else if (theme.layout === 'executive') body = executiveDoc(theme, data);
  else body = standardDoc(theme, data);

  const label = (template || 'classic').charAt(0).toUpperCase() + (template || 'classic').slice(1);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${esc(data.personalInfo.fullName || 'Resume')} — ${esc(label)} Template</title>
<style>${BASE_STYLE}</style>
</head>
<body>
  <div class="print-bar">
    <button onclick="window.print()">Print / Save as PDF</button>
    <span>${esc(label)} template${isSample ? ' — sample preview (fill in the form to see your own details)' : ''}</span>
  </div>
  <div class="page-wrap">
    <div class="page">${body}</div>
  </div>
</body>
</html>`;
}
