// 문서 점검: node scripts/check-docs.mjs (CI: .github/workflows/docs-check.yml)
//  · docs/index.html 이 파일 하나로 동작하는지: 외부 리소스 없음, id 중복 없음, 내부 앵커 존재, 상대 경로 링크 없음
//  · README.md 의 상대 경로 링크가 실제로 있는지
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];

const html = fs.readFileSync(path.join(ROOT, 'docs/index.html'), 'utf8');
const body = html.slice(html.indexOf('<body'), html.lastIndexOf('<script>'));
const scan = html.replace(/data:[^"'\s)]+/g, 'data:');
for (const [pattern, label] of [
  [/<script[^>]*\ssrc=/i, '외부 <script src>'],
  [/<link[^>]*\shref=(?!["']?data:)/i, 'data: 가 아닌 <link href>'],
  [/<img[^>]*\ssrc=(?!["']?data:)/i, 'data: 가 아닌 <img src>'],
  [/@import|(?<![A-Za-z])url\(\s*(?!["']?(?:data:|#))/, 'CSS @import / url()'],
]) if (pattern.test(scan)) problems.push(`docs/index.html: 외부 리소스 — ${label}`);

const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const duplicated = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
if (duplicated.length) problems.push(`docs/index.html: 중복 id — ${duplicated.join(', ')}`);
const missing = [...new Set([...body.matchAll(/\shref="#([^"]+)"/g)].map((m) => m[1]).filter((a) => !ids.includes(a)))];
if (missing.length) problems.push(`docs/index.html: 없는 앵커 — ${missing.join(', ')}`);
const relative = [...body.matchAll(/\s(?:href|src)="([^"#][^"]*)"/g)].map((m) => m[1]).filter((u) => !/^(https?:|mailto:|data:|ghapp:)/.test(u));
if (relative.length) problems.push(`docs/index.html: 상대 경로 링크 — ${relative.join(', ')}`);

const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
for (const [, target] of readme.matchAll(/\]\((?!https?:|#|mailto:)([^)#\s]+)/g)) {
  if (!fs.existsSync(path.join(ROOT, target))) problems.push(`README.md: 없는 파일 — ${target}`);
}

for (const problem of problems) console.log(problem);
console.log(problems.length ? `FAIL — ${problems.length}건` : 'OK — docs/index.html · README.md');
process.exit(problems.length ? 1 : 0);
