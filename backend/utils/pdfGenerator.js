const PDFDocument = require('pdfkit');

// Each theme drives both color and layout choices for the PDF export.
// `layout` selects which renderer function is used below.
const THEMES = {
  classic: {
    accent: '#2c3e50', text: '#2d3436', light: '#7f8c8d',
    font: 'Times-Roman', boldFont: 'Times-Bold', italicFont: 'Times-Italic',
    align: 'center', layout: 'standard',
  },
  modern: {
    accent: '#0d9488', text: '#1f2937', light: '#6b7280',
    font: 'Helvetica', boldFont: 'Helvetica-Bold', italicFont: 'Helvetica-Oblique',
    align: 'left', layout: 'standard',
  },
  minimal: {
    accent: '#111827', text: '#374151', light: '#9ca3af',
    font: 'Helvetica', boldFont: 'Helvetica-Bold', italicFont: 'Helvetica-Oblique',
    align: 'left', layout: 'minimal',
  },
  creative: {
    accent: '#7c3aed', sidebarText: '#f5f3ff', text: '#1f2937', light: '#6b7280',
    font: 'Helvetica', boldFont: 'Helvetica-Bold', italicFont: 'Helvetica-Oblique',
    layout: 'sidebar',
  },
  executive: {
    accent: '#1a2332', gold: '#b8860b', text: '#1f2937', light: '#6b7280',
    font: 'Helvetica', boldFont: 'Helvetica-Bold', italicFont: 'Helvetica-Oblique',
    layout: 'executive',
  },
};

function section(doc, title, theme, opts = {}) {
  const width = opts.width || (doc.page.width - doc.page.margins.left - doc.page.margins.right);
  const x = opts.x !== undefined ? opts.x : doc.page.margins.left;
  doc.moveDown(0.8);
  doc.x = x;
  doc.fontSize(12.5).fillColor(theme.accent).font(theme.boldFont).text(title.toUpperCase(), x, doc.y, { width });
  const lineY = doc.y + 2;
  doc.moveTo(x, lineY).lineTo(x + width, lineY).strokeColor(theme.accent).lineWidth(theme.layout === 'minimal' ? 0.5 : 1).stroke();
  doc.moveDown(0.5);
  doc.fillColor(theme.text).font(theme.font);
}

function renderExperience(doc, theme, experience, x, width) {
  experience.forEach((exp, i) => {
    doc.x = x;
    doc.fontSize(11).font(theme.boldFont).fillColor(theme.text)
      .text(`${exp.role || 'Role'} — ${exp.company || 'Company'}`, x, doc.y, { width });
    doc.x = x;
    doc.fontSize(9.5).font(theme.italicFont).fillColor(theme.light)
      .text(`${exp.startDate || ''} - ${exp.endDate || 'Present'}${exp.location ? '  |  ' + exp.location : ''}`, x, doc.y, { width });
    doc.moveDown(0.2);
    doc.fontSize(10).font(theme.font).fillColor(theme.text);
    (exp.bullets || []).forEach((bullet) => {
      doc.x = x;
      doc.text(`•  ${bullet}`, x + 4, doc.y, { width: width - 4 });
    });
    if (i < experience.length - 1) doc.moveDown(0.4);
  });
}

function renderEducation(doc, theme, education, x, width) {
  education.forEach((edu, i) => {
    doc.x = x;
    doc.fontSize(11).font(theme.boldFont).fillColor(theme.text)
      .text(`${edu.degree || 'Degree'} — ${edu.school || 'Institution'}`, x, doc.y, { width });
    doc.x = x;
    doc.fontSize(9.5).font(theme.italicFont).fillColor(theme.light)
      .text(`${edu.startYear || ''} - ${edu.endYear || ''}${edu.gpa ? '  |  GPA: ' + edu.gpa : ''}`, x, doc.y, { width });
    if (i < education.length - 1) doc.moveDown(0.3);
  });
}

function renderProjects(doc, theme, projects, x, width) {
  projects.forEach((proj, i) => {
    doc.x = x;
    doc.fontSize(11).font(theme.boldFont).fillColor(theme.text).text(proj.name || 'Project', x, doc.y, { width });
    if (proj.description) {
      doc.x = x;
      doc.fontSize(10).font(theme.font).fillColor(theme.text).text(proj.description, x, doc.y, { width });
    }
    if (i < projects.length - 1) doc.moveDown(0.3);
  });
}

// --- Standard layout: used by classic / modern / minimal ---
function renderStandard(doc, theme, data) {
  const { personalInfo, summary, experience, education, skills, projects } = data;
  const marginX = doc.page.margins.left;
  const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const align = theme.align;
  const minimal = theme.layout === 'minimal';

  doc.fontSize(minimal ? 22 : 24).fillColor(theme.accent).font(theme.boldFont)
    .text(personalInfo.fullName || 'Your Name', marginX, doc.y, { align, width });

  if (personalInfo.title) {
    doc.fontSize(12).fillColor(theme.light).font(theme.italicFont)
      .text(personalInfo.title, marginX, doc.y, { align, width });
  }

  const contactBits = [personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.linkedin]
    .filter(Boolean).join('   |   ');
  if (contactBits) {
    doc.moveDown(0.3);
    doc.fontSize(9.5).fillColor(theme.text).font(theme.font).text(contactBits, marginX, doc.y, { align, width });
  }

  doc.moveDown(0.5);
  if (!minimal) {
    doc.moveTo(marginX, doc.y).lineTo(marginX + width, doc.y).strokeColor(theme.accent).lineWidth(1.5).stroke();
  } else {
    doc.moveTo(marginX, doc.y).lineTo(marginX + width, doc.y).strokeColor('#e5e7eb').lineWidth(0.75).stroke();
  }

  if (summary) {
    section(doc, 'Summary', theme, { x: marginX, width });
    doc.fontSize(10.5).text(summary, marginX, doc.y, { width, align: 'left' });
  }
  if (skills.length) {
    section(doc, 'Skills', theme, { x: marginX, width });
    doc.fontSize(10.5).text(skills.join(minimal ? '    ' : '   •   '), marginX, doc.y, { width });
  }
  if (experience.length) {
    section(doc, 'Experience', theme, { x: marginX, width });
    renderExperience(doc, theme, experience, marginX, width);
  }
  if (projects.length) {
    section(doc, 'Projects', theme, { x: marginX, width });
    renderProjects(doc, theme, projects, marginX, width);
  }
  if (education.length) {
    section(doc, 'Education', theme, { x: marginX, width });
    renderEducation(doc, theme, education, marginX, width);
  }
}

// --- Sidebar layout: used by creative ---
function renderSidebar(doc, theme, data) {
  const { personalInfo, summary, experience, education, skills, projects } = data;
  const sidebarWidth = 175;
  const pageHeight = doc.page.height;
  const mainX = sidebarWidth + 40;
  const mainWidth = doc.page.width - mainX - doc.page.margins.right;

  // Sidebar background (drawn first, full page height)
  doc.rect(0, 0, sidebarWidth, pageHeight).fill(theme.accent);

  let sy = 50;
  doc.fillColor(theme.sidebarText).font(theme.boldFont).fontSize(18)
    .text(personalInfo.fullName || 'Your Name', 24, sy, { width: sidebarWidth - 48 });
  sy = doc.y + 4;

  if (personalInfo.title) {
    doc.font(theme.italicFont).fontSize(10.5).fillColor(theme.sidebarText)
      .text(personalInfo.title, 24, sy, { width: sidebarWidth - 48 });
    sy = doc.y + 12;
  }

  const contactLines = [personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.linkedin].filter(Boolean);
  if (contactLines.length) {
    doc.font(theme.boldFont).fontSize(9.5).fillColor(theme.sidebarText).text('CONTACT', 24, sy, { width: sidebarWidth - 48 });
    sy = doc.y + 4;
    doc.font(theme.font).fontSize(9);
    contactLines.forEach((line) => {
      doc.fillColor(theme.sidebarText).text(line, 24, sy, { width: sidebarWidth - 48 });
      sy = doc.y + 3;
    });
    sy += 10;
  }

  if (skills.length) {
    doc.font(theme.boldFont).fontSize(9.5).fillColor(theme.sidebarText).text('SKILLS', 24, sy, { width: sidebarWidth - 48 });
    sy = doc.y + 4;
    doc.font(theme.font).fontSize(9);
    skills.forEach((s) => {
      doc.fillColor(theme.sidebarText).text(`•  ${s}`, 24, sy, { width: sidebarWidth - 48 });
      sy = doc.y + 3;
    });
  }

  if (education.length) {
    sy += 12;
    doc.font(theme.boldFont).fontSize(9.5).fillColor(theme.sidebarText).text('EDUCATION', 24, sy, { width: sidebarWidth - 48 });
    sy = doc.y + 4;
    education.forEach((edu) => {
      doc.font(theme.boldFont).fontSize(9).fillColor(theme.sidebarText).text(edu.degree || 'Degree', 24, sy, { width: sidebarWidth - 48 });
      sy = doc.y + 1;
      doc.font(theme.font).fontSize(8.5).fillColor(theme.sidebarText)
        .text(`${edu.school || ''}`, 24, sy, { width: sidebarWidth - 48 });
      sy = doc.y + 1;
      doc.fontSize(8).text(`${edu.startYear || ''} - ${edu.endYear || ''}`, 24, sy, { width: sidebarWidth - 48 });
      sy = doc.y + 8;
    });
  }

  // Main column
  doc.y = 50;
  doc.x = mainX;

  if (summary) {
    section(doc, 'Summary', theme, { x: mainX, width: mainWidth });
    doc.fontSize(10.5).fillColor(theme.text).text(summary, mainX, doc.y, { width: mainWidth });
  }
  if (experience.length) {
    section(doc, 'Experience', theme, { x: mainX, width: mainWidth });
    renderExperience(doc, theme, experience, mainX, mainWidth);
  }
  if (projects.length) {
    section(doc, 'Projects', theme, { x: mainX, width: mainWidth });
    renderProjects(doc, theme, projects, mainX, mainWidth);
  }
}

// --- Executive layout: dark header band + gold accent ---
function renderExecutive(doc, theme, data) {
  const { personalInfo, summary, experience, education, skills, projects } = data;
  const marginX = doc.page.margins.left;
  const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const bandHeight = 110;

  doc.rect(0, 0, doc.page.width, bandHeight).fill(theme.accent);

  doc.fillColor('#ffffff').font(theme.boldFont).fontSize(24)
    .text(personalInfo.fullName || 'Your Name', marginX, 32, { width });
  if (personalInfo.title) {
    doc.font(theme.font).fontSize(12).fillColor(theme.gold).text(personalInfo.title, marginX, doc.y + 2, { width });
  }
  const contactBits = [personalInfo.email, personalInfo.phone, personalInfo.location, personalInfo.linkedin]
    .filter(Boolean).join('   |   ');
  if (contactBits) {
    doc.font(theme.font).fontSize(9.5).fillColor('#e5e7eb').text(contactBits, marginX, doc.y + 6, { width });
  }

  doc.rect(0, bandHeight, doc.page.width, 4).fill(theme.gold);

  doc.y = bandHeight + 26;

  const goldTheme = { ...theme, accent: theme.gold };

  if (summary) {
    section(doc, 'Summary', goldTheme, { x: marginX, width });
    doc.fontSize(10.5).fillColor(theme.text).text(summary, marginX, doc.y, { width });
  }
  if (skills.length) {
    section(doc, 'Core Skills', goldTheme, { x: marginX, width });
    doc.fontSize(10.5).fillColor(theme.text).text(skills.join('   •   '), marginX, doc.y, { width });
  }
  if (experience.length) {
    section(doc, 'Experience', goldTheme, { x: marginX, width });
    renderExperience(doc, theme, experience, marginX, width);
  }
  if (projects.length) {
    section(doc, 'Projects', goldTheme, { x: marginX, width });
    renderProjects(doc, theme, projects, marginX, width);
  }
  if (education.length) {
    section(doc, 'Education', goldTheme, { x: marginX, width });
    renderEducation(doc, theme, education, marginX, width);
  }
}

function generateResumePdf(template, data) {
  const theme = THEMES[template] || THEMES.classic;
  const doc = new PDFDocument({ size: 'A4', margin: 50 });

  const normalized = {
    personalInfo: data.personalInfo || {},
    summary: data.summary || '',
    experience: data.experience || [],
    education: data.education || [],
    skills: data.skills || [],
    projects: data.projects || [],
  };

  if (theme.layout === 'sidebar') {
    renderSidebar(doc, theme, normalized);
  } else if (theme.layout === 'executive') {
    renderExecutive(doc, theme, normalized);
  } else {
    renderStandard(doc, theme, normalized);
  }

  return doc;
}

module.exports = { generateResumePdf };
