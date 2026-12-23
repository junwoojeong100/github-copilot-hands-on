// 문서 무결성 점검:
//  1) 내부 앵커(#...)와 상대 경로 링크·이미지가 실제로 존재하는지 확인합니다.
//  2) 워크숍 가이드(docs/workshop/index.html)가 "파일 하나로 동작"하는지(외부 리소스 없음, id·앵커 정상), 그리고
//     가이드에 담긴 연습·정답·진행자 파일이 원본과 같은지(동기화 누락 방지) 확인합니다.
//     1~2시간 체험 가이드(docs/index.html)는 "파일 하나로 동작"만 확인합니다.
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

// ---- 워크숍 가이드(docs/workshop/index.html) 점검 ----
const SOURCE_REPO = 'junwoojeong100/github-copilot-hands-on';
const GUIDE = 'docs/workshop/index.html';
const STANDALONE_GUIDES = ['docs/index.html'];
const unescapeHtml = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const skeleton = (s) => s.replace(/[^0-9A-Za-z가-힣]/g, '');
const bodyOf = (html) => html.slice(html.indexOf('<body'), html.lastIndexOf('<script>'));

// 파일 하나로 동작하는 HTML 공통 점검: 외부 리소스 · id 중복 · 내부 앵커 · 상대 링크
function checkStandalone(html) {
  const problems = [];
  const body = bodyOf(html);

  // 1) 파일 하나로 동작: 외부 리소스 금지
  const forbidden = [
    [/<script[^>]*\ssrc=/i, '외부 <script src>'],
    [/<link[^>]*\shref=(?!["']?data:)/i, 'data: 가 아닌 <link href>'],
    [/<img[^>]*\ssrc=(?!["']?data:)/i, 'data: 가 아닌 <img src>'],
    [/@import|(?<![A-Za-z])url\(\s*(?!["']?(?:data:|#))/, 'CSS @import / url()'],
  ];
  const scan = html.replace(/data:[^"'\s)]+/g, 'data:'); // data: URI 안의 내용(파비콘 SVG 등)은 제외
  for (const [re, label] of forbidden) if (re.test(scan)) problems.push(`외부 리소스 사용 금지 위반: ${label}`);

  // 2) id 중복 · 내부 앵커
  const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const idSet = new Set();
  const dup = new Set();
  for (const id of ids) (idSet.has(id) ? dup : idSet).add(id);
  if (dup.size) problems.push(`중복 id: ${[...dup].join(', ')}`);
  const anchors = [...body.matchAll(/\shref="#([^"]*)"/g)].map((m) => decodeURIComponent(m[1])).filter(Boolean);
  const badAnchors = [...new Set(anchors.filter((a) => !idSet.has(a)))];
  if (badAnchors.length) problems.push(`깨진 앵커: ${badAnchors.map((a) => '#' + a).join(', ')}`);

  // 3) 상대 경로 링크는 쓰지 않는다 (파일 하나로 옮겨도 깨지지 않게)
  const rel = [...body.matchAll(/\s(?:href|src)="([^"#][^"]*)"/g)].map((m) => m[1]).filter((u) => !/^(https?:|mailto:|data:|ghapp:|tel:)/.test(u));
  if (rel.length) problems.push(`상대 경로 링크: ${[...new Set(rel)].slice(0, 5).join(', ')}`);
  return problems;
}

function checkGuide() {
  const guidePath = path.join(ROOT, GUIDE);
  if (!fs.existsSync(guidePath)) return [`${GUIDE} 파일이 없습니다`];
  const html = fs.readFileSync(guidePath, 'utf8');
  const body = bodyOf(html);
  const problems = checkStandalone(html);

  // 4) 동기화: 원본 저장소(또는 로컬)에서만 확인 — 참가자 복사본에서는 연습 파일을 바꿔도 CI가 실패하지 않게 한다
  const inSource = !process.env.GITHUB_REPOSITORY || process.env.GITHUB_REPOSITORY === SOURCE_REPO;
  if (inSource) {
    let embedded = 0;
    for (const m of body.matchAll(/<pre[^>]*\sdata-src="([^"]+)"[^>]*><code>([\s\S]*?)<\/code><\/pre>/g)) {
      embedded++;
      const file = path.join(ROOT, m[1]);
      if (!fs.existsSync(file)) problems.push(`가이드에 임베드된 ${m[1]}가 저장소에 없습니다`);
      else if (unescapeHtml(m[2]) !== fs.readFileSync(file, 'utf8')) problems.push(`가이드에 임베드된 ${m[1]}가 원본과 다릅니다 — ${GUIDE}의 해당 블록을 갱신하세요`);
    }
    if (!embedded) problems.push('가이드에 임베드된 파일(data-src)을 찾지 못했습니다');
    const svg = fs.readFileSync(path.join(ROOT, 'docs/img/app-tour.svg')).toString('base64');
    if (!html.includes(`data:image/svg+xml;base64,${svg}`)) problems.push('가이드의 앱 구성도가 docs/img/app-tour.svg와 다릅니다 — 가이드의 그림을 갱신하세요');

    // 가이드에 풀어 담은 문서(진행자 자료·정답 설정 안내)의 문장이 모두 반영되었는지
    const haystack = skeleton(unescapeHtml(body.replace(/<[^>]+>/g, '')));
    for (const file of ['facilitator/preflight.md', 'facilitator/answer-key.md', 'examples/README.md']) {
      const lines = fs.readFileSync(path.join(ROOT, file), 'utf8').split('\n');
      lines.forEach((line, i) => {
        if (/^#\s/.test(line)) return;
        const text = line.replace(/^\s*(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?/, '').replace(/\]\([^)]*\)/g, ']');
        const key = skeleton(text);
        if (key.length >= 12 && !haystack.includes(key.slice(0, 24))) problems.push(`${file}:${i + 1} 내용이 ${GUIDE}에 반영되지 않았습니다 — "${line.trim().slice(0, 40)}…"`);
      });
    }
  }
  return problems;
}

const guideProblems = checkGuide();
console.log(`${guideProblems.length ? 'FAIL' : 'OK  '} ${GUIDE} — 단일 파일 · 앵커 · 동기화`);
for (const p of guideProblems) console.log(`   ${p}`);
if (guideProblems.length) failed = true;
for (const file of STANDALONE_GUIDES) {
  const full = path.join(ROOT, file);
  const problems = fs.existsSync(full) ? checkStandalone(fs.readFileSync(full, 'utf8')) : [`${file} 파일이 없습니다`];
  console.log(`${problems.length ? 'FAIL' : 'OK  '} ${file} — 단일 파일 · 앵커`);
  for (const p of problems) console.log(`   ${p}`);
  if (problems.length) failed = true;
}
process.exit(failed ? 1 : 0);
