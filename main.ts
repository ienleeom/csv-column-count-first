import * as fs from 'node:fs';
import * as path from 'node:path';
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const files = fs.readdirSync(inDir).filter(f => f.endsWith('.in'));
if (files.length !== 1) throw new Error('expected one .in file');
const name = files[0];
const buf = fs.readFileSync(path.join(inDir, name));
const QUOTE = 0x22, COMMA = 0x2c, LF = 0x0a;
const outParts: string[] = [];
let inQuotes = false, commas = 0, lineHas = false;
for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  if (b === LF) {
    outParts.push(String(commas + 1));
    inQuotes = false; commas = 0; lineHas = false;
    continue;
  }
  lineHas = true;
  if (b === QUOTE) {
    if (inQuotes && buf[i + 1] === QUOTE) { i++; continue; }
    inQuotes = !inQuotes;
  } else if (b === COMMA && !inQuotes) commas++;
}
if (lineHas) outParts.push(String(commas + 1));
fs.mkdirSync(outDir, { recursive: true });
const out = outParts.length ? outParts.join('\n') + '\n' : '';
fs.writeFileSync(path.join(outDir, name.replace(/\.in$/, '.out')), out);
