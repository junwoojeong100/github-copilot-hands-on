// 문서 무결성 점검: 내부 앵커(#...)와 상대 경로 링크·이미지가 실제로 존재하는지 확인합니다.
// CI(.github/workflows/docs-check.yml)와 로컬에서 같은 명령으로 실행합니다.
//   npm install github-slugger --no-save && node scripts/check-docs.mjs
import GithubSlugger from 'github-slugger';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILES = ['README.md', 'facilitator/preflight.md', 'facilitator/answer-key.md', 'examples/README.md'];

let failed = false;
for (const file of FILES) {
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) {
    console.log(`FAIL ${file} — 파일이 없습니다`);
    failed = true;
    continue;
  }
  const text = fs.readFileSync(full, 'utf8');

  // 코드 블록 밖의 제목에서 GitHub와 같은 규칙으로 앵커를 만든다.
  const slugger = new GithubSlugger();
  const slugs = new Set();
  let inFence = false;
  for (const line of text.split('\n')) {
    if (/^```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = line.match(/^(#{1,6})\s+(.*)$/);
    if (match) {
      slugs.add(slugger.slug(match[2].replace(/`([^`]*)`/g, '$1').replace(/\*\*([^*]*)\*\*/g, '$1').trim()));
    }
  }

  const withoutCode = text.replace(/```[\s\S]*?```/g, '');
  const anchors = [...withoutCode.matchAll(/\]\(#([^)]+)\)/g)].map((m) => decodeURIComponent(m[1]));
  const badAnchors = [...new Set(anchors.filter((a) => !slugs.has(a)))];

  const links = [...withoutCode.matchAll(/\]\((?!https?:|#|mailto:)([^)#\s]+)(?:#[^)]*)?\)/g)].map((m) => decodeURIComponent(m[1]));
  const badLinks = [...new Set(links.filter((p) => !fs.existsSync(path.resolve(ROOT, path.dirname(file), p))))];

  const ok = !badAnchors.length && !badLinks.length;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${file} — 앵커 ${anchors.length}개, 상대 링크 ${links.length}개`);
  for (const a of badAnchors) console.log(`   깨진 앵커: #${a}`);
  for (const p of badLinks) console.log(`   없는 파일: ${p}`);
  if (!ok) failed = true;
}
process.exit(failed ? 1 : 0);
