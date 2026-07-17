import React from 'react';

export const TEMPLATES = [
  {
    id: 'classic',
    label: 'Classic',
    blurb: 'Centered serif header, timeless layout',
    accent: '#2c3e50',
    thumb: 'centered',
  },
  {
    id: 'modern',
    label: 'Modern',
    blurb: 'Left-aligned header, teal accent',
    accent: '#0d9488',
    thumb: 'left',
  },
  {
    id: 'minimal',
    label: 'Minimal',
    blurb: 'Understated, spacious, distraction-free',
    accent: '#111827',
    thumb: 'minimal',
  },
  {
    id: 'creative',
    label: 'Creative',
    blurb: 'Bold color sidebar for contact & skills',
    accent: '#7c3aed',
    thumb: 'sidebar',
  },
  {
    id: 'executive',
    label: 'Executive',
    blurb: 'Dark header band with gold accent',
    accent: '#1a2332',
    accent2: '#b8860b',
    thumb: 'band',
  },
];

// A tiny, purely-CSS mockup that mirrors each template's real layout,
// so the picker doubles as a preview instead of just a text label.
function Thumbnail({ t }) {
  if (t.thumb === 'sidebar') {
    return (
      <div className="thumb thumb-sidebar">
        <div className="thumb-side" style={{ background: t.accent }}>
          <div className="thumb-line light" style={{ width: '70%' }} />
          <div className="thumb-line light thin" style={{ width: '50%' }} />
          <div className="thumb-line light thin" style={{ width: '60%', marginTop: 6 }} />
          <div className="thumb-line light thin" style={{ width: '40%' }} />
        </div>
        <div className="thumb-main">
          <div className="thumb-line" style={{ width: '80%' }} />
          <div className="thumb-line thin" style={{ width: '90%' }} />
          <div className="thumb-line thin" style={{ width: '70%' }} />
        </div>
      </div>
    );
  }

  if (t.thumb === 'band') {
    return (
      <div className="thumb thumb-band">
        <div className="thumb-top-band" style={{ background: t.accent }}>
          <div className="thumb-line onband" style={{ width: '55%' }} />
          <div className="thumb-line onband thin" style={{ width: '35%', background: t.accent2 }} />
        </div>
        <div className="thumb-gold-strip" style={{ background: t.accent2 }} />
        <div className="thumb-band-body">
          <div className="thumb-line thin" style={{ width: '85%' }} />
          <div className="thumb-line thin" style={{ width: '65%' }} />
        </div>
      </div>
    );
  }

  if (t.thumb === 'minimal') {
    return (
      <div className="thumb thumb-minimal">
        <div className="thumb-line" style={{ width: '45%', background: t.accent }} />
        <div className="thumb-hairline" />
        <div className="thumb-line thin" style={{ width: '80%' }} />
        <div className="thumb-line thin" style={{ width: '60%' }} />
      </div>
    );
  }

  if (t.thumb === 'centered') {
    return (
      <div className="thumb thumb-centered">
        <div className="thumb-line center" style={{ width: '50%', background: t.accent }} />
        <div className="thumb-line center thin" style={{ width: '35%' }} />
        <div className="thumb-rule" style={{ background: t.accent }} />
        <div className="thumb-line thin" style={{ width: '85%' }} />
        <div className="thumb-line thin" style={{ width: '70%' }} />
      </div>
    );
  }

  // left (modern default)
  return (
    <div className="thumb thumb-left">
      <div className="thumb-line" style={{ width: '55%', background: t.accent }} />
      <div className="thumb-line thin" style={{ width: '35%' }} />
      <div className="thumb-rule" style={{ background: t.accent }} />
      <div className="thumb-line thin" style={{ width: '85%' }} />
      <div className="thumb-line thin" style={{ width: '65%' }} />
    </div>
  );
}

function TemplateSelector({ template, setTemplate, onPreview }) {
  return (
    <div className="template-selector">
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          className={`template-card ${template === t.id ? 'active' : ''}`}
          onClick={() => setTemplate(t.id)}
          type="button"
          style={{ '--card-accent': t.accent }}
        >
          <div
            className="thumb-clickable"
            role="button"
            tabIndex={0}
            title="Open full-size preview in a new tab"
            onClick={(e) => {
              e.stopPropagation();
              if (onPreview) onPreview(t.id);
            }}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && onPreview) {
                e.stopPropagation();
                e.preventDefault();
                onPreview(t.id);
              }
            }}
          >
            <Thumbnail t={t} />
            <span className="thumb-expand-hint">View full size ↗</span>
          </div>
          <span className="template-name">{t.label}</span>
          <span className="template-blurb">{t.blurb}</span>
        </button>
      ))}
    </div>
  );
}

export default TemplateSelector;
