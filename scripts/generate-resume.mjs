import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const chunks = [];
let length = 0;
const offsets = [0];

const push = (value) => {
  const buffer = Buffer.from(value, 'utf8');
  chunks.push(buffer);
  length += buffer.length;
};

const addObject = (index, content) => {
  offsets[index] = length;
  push(`${index} 0 obj\n${content}\nendobj\n`);
};

push('%PDF-1.4\n');

addObject(1, '<< /Type /Catalog /Pages 2 0 R >>');
addObject(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
addObject(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>');
addObject(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');

const text = 'BT\n/F1 18 Tf\n72 720 Td\n(Nanda Resume Placeholder) Tj\nET';
addObject(5, `<< /Length ${Buffer.byteLength(text, 'utf8')} >>\nstream\n${text}\nendstream`);

const xrefOffset = length;
let xref = 'xref\n0 6\n';
xref += '0000000000 65535 f \n';
for (let i = 1; i <= 5; i += 1) {
  xref += offsets[i].toString().padStart(10, '0');
  xref += ' 00000 n \n';
}
push(xref);
push('trailer\n<< /Root 1 0 R /Size 6 >>\n');
push(`startxref\n${xrefOffset}\n%%EOF\n`);

const filePath = join(process.cwd(), 'public', 'nanda-resume.pdf');
writeFileSync(filePath, Buffer.concat(chunks));
