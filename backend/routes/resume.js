const express = require('express');
const router = express.Router();
const { generateResumePdf } = require('../utils/pdfGenerator');

// POST /api/resume/export
// Body: { template: 'classic' | 'modern', data: {...resumeData} }
router.post('/export', async (req, res) => {
  try {
    const { template = 'classic', data } = req.body;

    if (!data || !data.personalInfo || !data.personalInfo.fullName) {
      return res.status(400).json({ error: 'Resume data with at least a full name is required.' });
    }

    const fileName = `${data.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);

    const doc = generateResumePdf(template, data);
    doc.pipe(res);
    doc.end();
  } catch (err) {
    console.error('PDF generation error:', err);
    res.status(500).json({ error: 'Failed to generate PDF resume.' });
  }
});

module.exports = router;
