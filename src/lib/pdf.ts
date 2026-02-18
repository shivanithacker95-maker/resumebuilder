import { chromium } from 'playwright';
import { ResumeData, CoverLetterData } from '@/types';

export async function generateResumePDF(
  resumeData: ResumeData,
  template: string = 'ats-simple',
  watermark: boolean = false
): Promise<Buffer> {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const html = renderResumeHTML(resumeData, template, watermark);

  await page.setContent(html, { waitUntil: 'networkidle' });

  const pdf = await page.pdf({
    format: 'A4',
    printBackground: true,
    margin: {
      top: '0.5in',
      right: '0.5in',
      bottom: '0.5in',
      left: '0.5in',
    },
  });

  await browser.close();

  return Buffer.from(pdf);
}

export async function generateCoverLetterPDF(
  coverLetterData: CoverLetterData,
  watermark: boolean = false
): Promise<Buffer> {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const html = renderCoverLetterHTML(coverLetterData, watermark);

  await page.setContent(html, { waitUntil: 'networkidle' });

  const pdf = await page.pdf({
    format: 'A4',
    printBackground: true,
    margin: {
      top: '1in',
      right: '1in',
      bottom: '1in',
      left: '1in',
    },
  });

  await browser.close();

  return Buffer.from(pdf);
}

function renderResumeHTML(
  data: ResumeData,
  template: string,
  watermark: boolean
): string {
  const { personalInfo, summary, experiences, education, skills, projects, certifications } = data;

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Arial', sans-serif;
      font-size: 11pt;
      line-height: 1.4;
      color: #222;
      ${watermark ? "position: relative;" : ""}
    }
    ${watermark ? `
    body::before {
      content: "PREVIEW";
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-45deg);
      font-size: 120pt;
      font-weight: bold;
      color: rgba(200, 200, 200, 0.2);
      z-index: 9999;
      pointer-events: none;
    }
    ` : ""}
    .header {
      text-align: center;
      margin-bottom: 20px;
      padding-bottom: 10px;
      border-bottom: 2px solid #333;
    }
    .name {
      font-size: 24pt;
      font-weight: bold;
      margin-bottom: 8px;
    }
    .contact {
      font-size: 10pt;
      color: #555;
    }
    .section {
      margin-top: 20px;
    }
    .section-title {
      font-size: 14pt;
      font-weight: bold;
      text-transform: uppercase;
      border-bottom: 1px solid #333;
      margin-bottom: 10px;
      padding-bottom: 4px;
    }
    .experience-item, .education-item, .project-item {
      margin-bottom: 15px;
    }
    .item-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 4px;
    }
    .item-title {
      font-weight: bold;
    }
    .item-subtitle {
      font-style: italic;
      color: #555;
    }
    .item-date {
      color: #555;
      font-size: 10pt;
    }
    ul {
      margin-left: 20px;
      margin-top: 5px;
    }
    li {
      margin-bottom: 3px;
    }
    .skills-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .skill-tag {
      background: #f0f0f0;
      padding: 4px 12px;
      border-radius: 4px;
      font-size: 10pt;
    }
    strong, b {
      font-weight: bold;
      color: #000;
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="name">${personalInfo.fullName}</div>
    <div class="contact">
      ${personalInfo.email} • ${personalInfo.phone} • ${personalInfo.location}
      ${personalInfo.linkedin ? ` • ${personalInfo.linkedin}` : ''}
      ${personalInfo.github ? ` • ${personalInfo.github}` : ''}
      ${personalInfo.portfolio ? ` • ${personalInfo.portfolio}` : ''}
    </div>
  </div>

  ${summary ? `
  <div class="section">
    <div class="section-title">Professional Summary</div>
    <p>${summary}</p>
  </div>
  ` : ''}

  ${experiences.length > 0 ? `
  <div class="section">
    <div class="section-title">Experience</div>
    ${experiences.map(exp => `
      <div class="experience-item">
        <div class="item-header">
          <div>
            <div class="item-title">${exp.jobTitle}</div>
            <div class="item-subtitle">${exp.company}</div>
          </div>
          <div class="item-date">${exp.startDate} - ${exp.currentlyWorking ? 'Present' : exp.endDate}</div>
        </div>
        <ul>
          ${exp.responsibilities.map((resp: string) => `<li>${resp}</li>`).join('')}
        </ul>
      </div>
    `).join('')}
  </div>
  ` : ''}

  ${projects.length > 0 ? `
  <div class="section">
    <div class="section-title">Projects</div>
    ${projects.map(proj => `
      <div class="project-item">
        <div class="item-header">
          <div class="item-title">${proj.name}</div>
          ${proj.url ? `<div class="item-date">${proj.url}</div>` : ''}
        </div>
        <p>${proj.description}</p>
        <p style="margin-top: 4px;"><strong>Technologies:</strong> ${proj.technologies.join(', ')}</p>
      </div>
    `).join('')}
  </div>
  ` : ''}

  ${education.length > 0 ? `
  <div class="section">
    <div class="section-title">Education</div>
    ${education.map(edu => `
      <div class="education-item">
        <div class="item-header">
          <div>
            <div class="item-title">${edu.degree}</div>
            <div class="item-subtitle">${edu.institution}</div>
          </div>
          <div class="item-date">${edu.graduationDate}${edu.gpa ? ` • GPA: ${edu.gpa}` : ''}</div>
        </div>
      </div>
    `).join('')}
  </div>
  ` : ''}

  ${skills.length > 0 ? `
  <div class="section">
    <div class="section-title">Skills</div>
    <div class="skills-list">
      ${skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
    </div>
  </div>
  ` : ''}

  ${certifications.length > 0 ? `
  <div class="section">
    <div class="section-title">Certifications</div>
    ${certifications.map(cert => `
      <div style="margin-bottom: 8px;">
        <strong>${cert.name}</strong> - ${cert.issuer} (${cert.issueDate})
      </div>
    `).join('')}
  </div>
  ` : ''}
</body>
</html>
  `;
}

function renderCoverLetterHTML(data: CoverLetterData, watermark: boolean): string {
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Times New Roman', serif;
      font-size: 12pt;
      line-height: 1.6;
      color: #000;
      ${watermark ? "position: relative;" : ""}
    }
    ${watermark ? `
    body::before {
      content: "PREVIEW";
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) rotate(-45deg);
      font-size: 120pt;
      font-weight: bold;
      color: rgba(200, 200, 200, 0.2);
      z-index: 9999;
      pointer-events: none;
    }
    ` : ""}
    .date {
      margin-bottom: 30px;
    }
    .recipient {
      margin-bottom: 30px;
    }
    .content {
      white-space: pre-wrap;
      margin-bottom: 30px;
    }
    .closing {
      margin-top: 30px;
    }
  </style>
</head>
<body>
  <div class="date">${today}</div>

  <div class="recipient">
    Hiring Manager<br>
    ${data.company}
  </div>

  <div class="content">${data.content}</div>

  <div class="closing">
    Sincerely,<br>
    <br>
    <br>
    [Your Name]
  </div>
</body>
</html>
  `;
}
