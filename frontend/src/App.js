import React, { useState } from 'react';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import TemplateSelector from './components/TemplateSelector';
import { buildResumeHtml } from './utils/resumeHtml';

const initialData = {
  personalInfo: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
  },
  summary: '',
  skills: [],
  experience: [],
  education: [],
  projects: [],
};

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000';

function App() {
  const [resumeData, setResumeData] = useState(initialData);
  const [template, setTemplate] = useState('classic');
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState('');

  const openFullPreview = (templateId) => {
    const html = buildResumeHtml(resumeData, templateId || template);
    const win = window.open('', '_blank');
    if (!win) {
      setError('Your browser blocked the popup. Please allow popups for this site and try again.');
      return;
    }
    win.document.open();
    win.document.write(html);
    win.document.close();
  };

  const handleExport = async () => {
    setError('');
    if (!resumeData.personalInfo.fullName.trim()) {
      setError('Please enter your full name before exporting.');
      return;
    }
    setIsExporting(true);
    try {
      const response = await fetch(`${API_BASE}/api/resume/export`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ template, data: resumeData }),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error || 'Failed to export resume.');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.message || 'Something went wrong. Is the backend server running?');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Intern Resume Builder</h1>
        <p>Fill in your details, pick a template, and export a polished PDF resume.</p>
      </header>

      <TemplateSelector template={template} setTemplate={setTemplate} onPreview={openFullPreview} />

      <div className="app-body">
        <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
        <div>
          <div className="preview-toolbar">
            <span>Live preview</span>
            <button type="button" className="full-preview-btn" onClick={() => openFullPreview(template)}>
              Open Full Preview ↗
            </button>
          </div>
          <ResumePreview resumeData={resumeData} template={template} onOpenFull={openFullPreview} />
        </div>
      </div>

      <div className="export-bar">
        {error && <span className="export-error">{error}</span>}
        <button className="export-btn" onClick={handleExport} disabled={isExporting}>
          {isExporting ? 'Generating PDF…' : 'Export as PDF'}
        </button>
      </div>
    </div>
  );
}

export default App;
