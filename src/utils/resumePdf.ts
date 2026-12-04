import { CONTACT, EDUCATION, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';

/**
 * Escapes characters that have special meaning inside PDF literal strings.
 */
function escapePdfText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

interface TextCommand {
  text: string;
  x: number;
  y: number;
  size: number;
  bold?: boolean;
  gray?: number;
}

/**
 * Generates a valid, standalone PDF 1.4 document (A4 page, 595 x 842 pt)
 * containing Adikeshav M's verified profile information as a placeholder resume
 * until the final supplied PDF is uploaded.
 */
export function buildPlaceholderResumePdfBlob(): Blob {
  const cmds: string[] = [];

  const drawText = ({ text, x, y, size, bold = false, gray = 0.08 }: TextCommand) => {
    const font = bold ? '/F2' : '/F1';
    cmds.push(`${gray.toFixed(2)} g`);
    cmds.push(`BT ${font} ${size} Tf ${x} ${y} Td (${escapePdfText(text)}) Tj ET`);
  };

  const drawRule = (y: number, gray = 0.82) => {
    cmds.push(`${gray.toFixed(2)} G 0.75 w 50 ${y} m 545 ${y} l S`);
  };

  let y = 785;

  // Placeholder notice banner line
  drawText({
    text: 'PLACEHOLDER RESUME PDF - Replace with final supplied resume PDF when available',
    x: 50,
    y: 812,
    size: 8.5,
    gray: 0.45,
  });

  // Header
  drawText({ text: PROFILE.name, x: 50, y, size: 22, bold: true, gray: 0.05 });
  y -= 20;
  drawText({
    text: `${PROFILE.program} | ${PROFILE.university}, ${PROFILE.location}`,
    x: 50,
    y,
    size: 10.5,
    gray: 0.25,
  });
  y -= 16;
  drawText({
    text: `Email: ${CONTACT.email}   |   GitHub: ${CONTACT.githubHandle}`,
    x: 50,
    y,
    size: 9.5,
    gray: 0.3,
  });
  y -= 14;
  drawText({
    text: `LinkedIn: ${CONTACT.linkedinLabel}`,
    x: 50,
    y,
    size: 9.5,
    gray: 0.3,
  });

  y -= 16;
  drawRule(y);
  y -= 24;

  // Profile Summary
  drawText({ text: 'PROFILE', x: 50, y, size: 11, bold: true, gray: 0.08 });
  y -= 16;
  drawText({
    text: 'Self-motivated B.Tech Computer Science and Engineering (AI & ML) student and quick learner',
    x: 50,
    y,
    size: 10,
    gray: 0.2,
  });
  y -= 14;
  drawText({
    text: 'at REVA University, Bengaluru (expected graduation 2029). Interested in programming,',
    x: 50,
    y,
    size: 10,
    gray: 0.2,
  });
  y -= 14;
  drawText({
    text: 'learning new technologies, sports, and gaming.',
    x: 50,
    y,
    size: 10,
    gray: 0.2,
  });

  y -= 20;
  drawRule(y);
  y -= 24;

  // Education
  drawText({ text: 'EDUCATION', x: 50, y, size: 11, bold: true, gray: 0.08 });
  y -= 18;
  for (const item of EDUCATION) {
    drawText({ text: item.degree, x: 50, y, size: 10.5, bold: true, gray: 0.1 });
    drawText({ text: item.period, x: 455, y, size: 9.5, gray: 0.35 });
    y -= 14;
    const instLine = item.location
      ? `${item.institution}, ${item.location} - ${item.detail}`
      : `${item.institution} - ${item.detail}`;
    drawText({ text: instLine, x: 50, y, size: 9.5, gray: 0.28 });
    y -= 20;
  }

  drawRule(y + 4);
  y -= 20;

  // Technical Skills
  drawText({ text: 'TECHNICAL SKILLS', x: 50, y, size: 11, bold: true, gray: 0.08 });
  y -= 16;
  const skillList = SKILLS.map((s) => s.name).join(', ');
  drawText({ text: skillList, x: 50, y, size: 10, gray: 0.2 });

  y -= 22;
  drawRule(y);
  y -= 24;

  // Projects
  drawText({ text: 'PROJECTS', x: 50, y, size: 11, bold: true, gray: 0.08 });
  y -= 18;
  for (const project of PROJECTS) {
    drawText({
      text: `${project.title} - ${project.subtitle}`,
      x: 50,
      y,
      size: 10.5,
      bold: true,
      gray: 0.1,
    });
    y -= 14;
    drawText({ text: project.summary, x: 50, y, size: 9.5, gray: 0.25 });
    y -= 14;
    if (project.githubUrl) {
      drawText({ text: `GitHub: ${project.githubUrl}`, x: 50, y, size: 9, gray: 0.35 });
      y -= 18;
    } else {
      y -= 6;
    }
  }

  // Footer note
  drawRule(68, 0.88);
  drawText({
    text: 'Generated placeholder resume document for Adikeshav M. Official PDF resume pending upload.',
    x: 50,
    y: 50,
    size: 8.5,
    gray: 0.45,
  });

  const streamContent = cmds.join('\n');
  const encoder = new TextEncoder();
  const streamBytes = encoder.encode(streamContent);

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadPlaceholderResume(): void {
  const blob = buildPlaceholderResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Adikeshav_M_Resume_Placeholder.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1500);
}
