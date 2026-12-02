import type { PortfolioData } from '../types/portfolio';

function sanitizePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/\s+/g, ' ')
    .trim();
}

function wrapText(text: string, maxChars: number): string[] {
  const words = sanitizePdfText(text).split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!word) continue;
    if ((current + ' ' + word).trim().length <= maxChars) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a valid, standards-compliant single-page PDF resume directly
 * in the browser from the user's current editable portfolio state.
 */
export function buildResumePdfBlob(data: PortfolioData): Blob {
  const commands: string[] = [];
  let y = 748;
  const leftMargin = 54;

  const pushText = (
    text: string,
    x: number,
    yPos: number,
    size: number,
    font: 'F1' | 'F2' = 'F1',
    rgb: [number, number, number] = [0.08, 0.1, 0.16]
  ) => {
    const clean = sanitizePdfText(text);
    if (!clean) return;
    commands.push(
      `BT /${font} ${size} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg 1 0 0 1 ${x} ${yPos} Tm (${clean}) Tj ET`
    );
  };

  const pushRule = (yPos: number) => {
    commands.push(`0.82 0.85 0.91 RG 0.6 w ${leftMargin} ${yPos} m 558 ${yPos} l S`);
  };

  const pushSectionTitle = (title: string) => {
    if (y < 95) return;
    y -= 10;
    pushText(title.toUpperCase(), leftMargin, y, 10, 'F2', [0.22, 0.27, 0.65]);
    y -= 6;
    pushRule(y);
    y -= 16;
  };

  // Header
  pushText(data.profile.fullName || 'Student Developer', leftMargin, y, 22, 'F2', [0.05, 0.08, 0.18]);
  y -= 18;
  pushText(data.profile.roleKicker, leftMargin, y, 10.5, 'F1', [0.3, 0.35, 0.48]);
  y -= 15;
  pushText(
    `${data.contact.email}  |  ${data.contact.github}  |  ${data.contact.linkedin}`,
    leftMargin,
    y,
    9,
    'F1',
    [0.35, 0.4, 0.52]
  );
  y -= 10;
  pushRule(y);
  y -= 14;

  // Career Objective
  pushSectionTitle('Career Objective');
  for (const line of wrapText(data.about.careerObjective, 88)) {
    if (y < 70) break;
    pushText(line, leftMargin, y, 10, 'F1', [0.16, 0.2, 0.28]);
    y -= 14;
  }

  // Education
  pushSectionTitle('Education');
  pushText(
    `${data.education.degree} in ${data.education.branch}`,
    leftMargin,
    y,
    10.5,
    'F2',
    [0.08, 0.1, 0.16]
  );
  y -= 14;
  pushText(
    `${data.education.college}  |  ${data.education.academicYear}  |  Expected Graduation: ${data.education.graduationYear}  |  CGPA: ${data.education.gpa}`,
    leftMargin,
    y,
    9.5,
    'F1',
    [0.3, 0.35, 0.45]
  );
  y -= 14;
  for (const line of wrapText(`Relevant Coursework: ${data.education.coursework}`, 90)) {
    if (y < 70) break;
    pushText(line, leftMargin, y, 9.5, 'F1', [0.22, 0.26, 0.36]);
    y -= 13;
  }

  // Technical Skills
  pushSectionTitle('Technical Skills');
  const skillSummary = data.skills
    .map((s) => `${s.name} (${s.levelLabel})`)
    .join('  •  ');
  for (const line of wrapText(skillSummary, 88)) {
    if (y < 70) break;
    pushText(line, leftMargin, y, 10, 'F1', [0.16, 0.2, 0.28]);
    y -= 14;
  }

  // Projects
  pushSectionTitle('Projects');
  for (const project of data.projects.slice(0, 4)) {
    if (y < 95) break;
    pushText(
      `${project.name} — ${project.subtitle} (${project.timeline})`,
      leftMargin,
      y,
      10.5,
      'F2',
      [0.08, 0.1, 0.16]
    );
    y -= 13;
    pushText(
      `Technologies: ${project.technologies.join(', ')}  |  GitHub: ${project.githubUrl}`,
      leftMargin,
      y,
      9,
      'F1',
      [0.28, 0.33, 0.55]
    );
    y -= 13;
    for (const line of wrapText(project.description, 88)) {
      if (y < 70) break;
      pushText(line, leftMargin, y, 9.5, 'F1', [0.18, 0.22, 0.3]);
      y -= 13;
    }
    for (const bullet of project.highlights.slice(0, 2)) {
      for (const bLine of wrapText(`- ${bullet}`, 86)) {
        if (y < 65) break;
        pushText(bLine, leftMargin + 8, y, 9, 'F1', [0.24, 0.28, 0.38]);
        y -= 12;
      }
    }
    y -= 6;
  }

  const streamContent = commands.join('\n');
  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerResumeDownload(data: PortfolioData): void {
  const safeName = (data.profile.fullName || 'Student_Developer')
    .trim()
    .replace(/\s+/g, '_');

  if (data.resume.uploadedDataUrl && data.resume.uploadedFileName) {
    const link = document.createElement('a');
    link.href = data.resume.uploadedDataUrl;
    link.download = data.resume.uploadedFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  const blob = buildResumePdfBlob(data);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${safeName}_Resume.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
