# GitHub Copilot 앱 핸즈온 워크숍

> **지시하고, 검증하고, 승인합니다.** GitHub Copilot 앱을 직접 써 보는 실습 가이드입니다. 처음이라면 **1~2시간 체험**(화성 기지 ARES-7)으로 시작하고, 더 배우려면 **12개 랩 워크숍**으로 이어가세요. 비개발자와 개발자 모두를 위한 가이드입니다. (2026년 12월 23일 기준)

## 📖 가이드 열기

### 👉 [1~2시간 체험 가이드 열기 (웹)](https://junwoojeong100.github.io/github-copilot-hands-on/)

**화성 기지 ARES-7** — 말로 시키고, 확인하고, 승인하며 약 100분(핵심 60분) 동안 앱의 7가지 능력을 익히는 임무형 가이드입니다. 미션 데이터까지 HTML 파일 하나([`docs/index.html`](docs/index.html))에 들어 있고, 참가자 저장소는 [`ares7-mission`](https://github.com/junwoojeong100/ares7-mission) 템플릿으로 한 번에 만듭니다.

- 게임 느낌이 부담스러운 자리에는 [업무 모드](https://junwoojeong100.github.io/github-copilot-hands-on/?tone=calm)(`?tone=calm`) 링크를 주세요. 프롬프트와 정답은 같습니다.
- 진행자용 정답과 팁은 [`?facilitator=1`](https://junwoojeong100.github.io/github-copilot-hands-on/?facilitator=1)로 열면 보입니다.

### 🔎 더 깊게: [12개 랩 워크숍 가이드 (웹)](https://junwoojeong100.github.io/github-copilot-hands-on/workshop/)

일상 업무에서 커스텀 에이전트 · MCP · 병렬 세션 · 자동화 · Pull Request까지 이어지는 실습입니다. **비개발자는 코딩 없이 한국어 요청만으로, 개발자는 같은 이야기에서 코드 · 테스트 · PR까지** 경험하고, 가이드 맨 위에서 내 트랙을 고르면 추천 경로가 표시됩니다. 가이드는 HTML 파일 하나([`docs/workshop/index.html`](docs/workshop/index.html))에 전부 들어 있어, 저장해 두면 인터넷 없이도 열리고 인쇄하면 PDF로 보관할 수 있습니다.

바로가기: [준비물](https://junwoojeong100.github.io/github-copilot-hands-on/workshop/#prerequisites) · [Lab 0](https://junwoojeong100.github.io/github-copilot-hands-on/workshop/#lab-0) · [추천 코스](https://junwoojeong100.github.io/github-copilot-hands-on/workshop/#courses) · [트러블슈팅](https://junwoojeong100.github.io/github-copilot-hands-on/workshop/#troubleshooting) · [FAQ](https://junwoojeong100.github.io/github-copilot-hands-on/workshop/#faq)

## 한눈에 보기 (워크숍)

| 단계 | Lab | 하는 일 | 시간 |
| --- | --- | --- | --- |
| ① 맡겨보기 | 0–4 | 일을 맡기고 검증하기 — 회의록, 고객 답장, 지저분한 데이터, 웹페이지 | 110분 |
| ② 가르치기 | 5–7 | 내 방식을 파일로 가르치기 — 인스트럭션 · 스킬 · 커스텀 에이전트 · MCP | 60분 |
| ③ 확장하기 | 8–9 | 병렬 세션과 예약 실행 | 50분 |
| ④ 출시하기 | 10–11 | 가드레일 · Pull Request · 캡스톤 | 60분 (+ 개발자 심화 20분) |

랩만 약 4시간 40분이고, 90분 맛보기(Lab 0~2) · 반일 · 종일 구성을 고를 수 있습니다. 대상은 **비개발자**(기획, 마케팅, 영업·CS, 인사, 재무, 디자인)와 **개발자** — 앱을 처음 쓰는 모든 사람입니다. 개발자에게는 Lab 1·4·8에 🧑‍💻 변형이 더해지고 Lab 2·3은 선택입니다.

**보너스 랩 11개** — Projects · Office 파일 · Copilot CLI · 클라우드/샌드박스 · 딥링크 · **브라우저 사용 · 컴퓨터 사용 · 캔버스/플러그인 · 코드·보안 리뷰 · 멀티 에이전트 패턴 · 내 모델/Azure DevOps/WSL**. 어떤 기능을 어디서 체험하는지는 가이드의 [앱 기능 지도](https://junwoojeong100.github.io/github-copilot-hands-on/workshop/#feature-map)에서 한눈에 봅니다.

## 워크숍 시작하기

1. **가이드를 엽니다.** [워크숍 가이드](https://junwoojeong100.github.io/github-copilot-hands-on/workshop/)에서 준비물을 확인하고 Lab 0부터 위에서 아래로 따라 합니다.
2. **내 레포를 만듭니다.** 이 저장소는 *템플릿*입니다. 초록색 **Use this template → Create a new repository**로 **Private** 레포를 만드세요. **Fork는 쓰지 마세요** — 공개 원본의 포크는 공개 레포가 되어 내 업무 결과물이 그대로 공개됩니다.
3. **앱에서 연결합니다.** GitHub Copilot 앱에서 내 레포를 연결하고 첫 세션을 시작합니다. (Pull Request가 필요 없는 90분 맛보기라면 [▶ 앱에서 이 워크숍 레포 열기](https://github.com/copilot/app/launch?open=ghapp%3A%2F%2Fgithub.com%2Fjunwoojeong100%2Fgithub-copilot-hands-on)로 바로 클론해도 됩니다.)

## 저장소 구성

| 경로 | 내용 |
| --- | --- |
| [`docs/index.html`](docs/index.html) | **1~2시간 체험(화성 기지 ARES-7)** — 미션 데이터까지 파일 하나에 포함 |
| [`docs/workshop/index.html`](docs/workshop/index.html) | **12개 랩 워크숍 가이드** — 파일 하나로 동작 |
| [`docs/mars/index.html`](docs/mars/index.html) | 예전 체험 주소(`/mars/`)를 메인으로 넘기는 안내 페이지 |
| [`practice/`](practice) | 워크숍 연습 데이터(가상)와 개발자 샘플 코드(`practice/dev/`) |
| [`examples/`](examples) | 막혔을 때 비교하는 정답 설정 파일, 멀티 에이전트 예제(B10) |
| [`facilitator/`](facilitator) | 워크숍 진행자 자료 — 사전점검, 정답지, 정답 코드 |
| [`scripts/`](scripts) · [`.github/workflows/`](.github/workflows) | 링크와 가이드 동기화 점검(CI) |

두 가이드는 파일을 직접 편집합니다 — 편집 방법은 각 파일 위쪽 주석에 있습니다. ARES-7의 미션 데이터(`data-file` 블록)를 바꾸면 `ares7-mission` 템플릿 저장소와 정답표도 함께 바꾸세요. 가이드나 연습 파일을 고쳤다면 `npm install github-slugger --no-save && node scripts/check-docs.mjs`로 링크와 동기화를 점검하세요.

## 진행자

워크숍 가이드 주소 끝에 `?facilitator=1`을 붙여 열면 사전점검 체크리스트, 정답지, 진행 팁이 함께 보입니다(인쇄용 원본은 `facilitator/` 폴더). 앱 메뉴 이름은 버전마다 조금씩 바뀌므로 워크숍 전에 Lab 0~11을 한 번 직접 돌려보세요. 검증 범위는 가이드의 [이 가이드에 대하여](https://junwoojeong100.github.io/github-copilot-hands-on/workshop/#about)에 있습니다.

## 라이선스

MIT — [LICENSE](LICENSE). 이 저장소의 인물·회사·주문·피드백은 모두 가상입니다.
