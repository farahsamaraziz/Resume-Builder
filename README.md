# Intern Resume Builder

A full-stack resume builder that lets interns fill in a form, preview their resume live,
choose from **5 templates** (each shown as a real visual thumbnail, not just a text label),
and export a polished, responsive PDF.

- **Frontend:** React (form + live preview + visual template picker), responsive down to mobile widths
- **Backend:** Node.js / Express, using **PDFKit** to generate the PDF

## Templates

| Template  | Look |
|-----------|------|
| Classic   | Centered serif header, timeless layout |
| Modern    | Left-aligned header, teal accent, clean sans-serif |
| Minimal   | Airy, understated, hairline dividers, no heavy color |
| Creative  | Full-height colored sidebar for contact/skills/education, content on the right |
| Executive | Dark header band with a gold accent strip, formal section styling |

Each template has three synced representations:
1. A small CSS thumbnail in the picker (`frontend/src/components/TemplateSelector.js`)
2. A live HTML/CSS preview (`frontend/src/components/ResumePreview.js` + `styles/App.css`)
3. The actual PDFKit export layout (`backend/utils/pdfGenerator.js`)

## Project Structure

```
intern-resume-builder/
├── backend/
│   ├── server.js              # Express app entry point
│   ├── routes/resume.js       # POST /api/resume/export route
│   ├── utils/pdfGenerator.js  # PDFKit logic (classic + modern templates)
│   └── package.json
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── App.js
    │   ├── index.js
    │   ├── components/
    │   │   ├── ResumeForm.js
    │   │   ├── ResumePreview.js
    │   │   └── TemplateSelector.js
    │   └── styles/App.css
    └── package.json
```

## Recent fixes & additions

- **Full-size template preview in a new tab.** Click any template thumbnail in the
  picker, the "Open Full Preview ↗" button, or the live preview panel itself, and a
  new browser tab opens with that template rendered at true page size (with a
  Print / Save as PDF button). If the form is still empty it shows sample content so
  you can see what the template looks like before filling anything in. Logic lives in
  `frontend/src/utils/resumeHtml.js`.
- **Fixed the Skills input.** Previously the field re-derived its displayed value from
  the parsed skills array on every keystroke, which stripped trailing commas/spaces
  as you typed and made it feel broken. The input now keeps its own raw text state
  while still parsing into the array that feeds the preview and PDF export, and each
  parsed skill is echoed back as a small chip under the field so you can confirm it
  was picked up correctly.

## Setup & Run

### 1. Backend

```bash
cd backend
npm install
npm start
```

This starts the API at `http://localhost:5000`. Health check: `GET /api/health`.

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm start
```

This starts the React app at `http://localhost:3000`. It's already configured
(`proxy` in package.json / `REACT_APP_API_BASE`) to talk to the backend at
`http://localhost:5000`.

## How it works

1. Fill in personal info, summary, skills, experience, education, and projects in the form.
2. The right-hand panel updates live to preview your resume.
3. Pick **Classic** or **Modern** template at the top.
4. Click **Export as PDF** — the frontend POSTs your resume JSON to
   `POST /api/resume/export`, the backend streams back a PDF generated with PDFKit,
   and your browser downloads it automatically as `YourName_Resume.pdf`.

## API

### `POST /api/resume/export`

**Body:**
```json
{
  "template": "classic",
  "data": {
    "personalInfo": { "fullName": "Jane Doe", "title": "CS Intern", "email": "...", "phone": "...", "location": "...", "linkedin": "..." },
    "summary": "...",
    "skills": ["JavaScript", "React"],
    "experience": [{ "role": "...", "company": "...", "location": "...", "startDate": "...", "endDate": "...", "bullets": ["..."] }],
    "education": [{ "degree": "...", "school": "...", "startYear": "...", "endYear": "...", "gpa": "..." }],
    "projects": [{ "name": "...", "description": "..." }]
  }
}
```

**Response:** `application/pdf` file stream.

## Extending

- Add more templates by adding an entry to `COLORS` in `backend/utils/pdfGenerator.js`
  and a matching CSS theme block in `frontend/src/styles/App.css`.
- Add persistence (save/load resumes) by wiring a database into the backend — the
  current version is stateless by design so interns can experiment freely.
