# 진행자 사전점검 체크리스트

> 인쇄해서 위에서 아래로 확인하세요. 현장 장애의 90%는 D-7에서 잡힙니다.

## D-7 — 계정, 권한, 저장소

- [ ] 모든 참가자가 **GitHub 계정**을 갖고 있다 (아이디 수합 완료)
- [ ] 모든 참가자의 **Copilot 사용 가능**을 확인했다 — [github.com/copilot](https://github.com/copilot)에서 답변을 받아봤는지
  - 회사 계정은 **GitHub Copilot app** 정책이 켜져 있어야 한다 (기본값은 켜짐, Copilot CLI 정책과 별개)
  - 보너스 B2(Office 파일)를 할 거라면 **Built-in Office plugins for the GitHub Copilot app** 정책이 따로 필요하다 (Business · Enterprise는 기본 꺼짐)
- [ ] **플랜·크레딧을 확인했다.** Free는 사용 가능한 모델과 월 사용량이 제한되어 후반부(Lab 8 병렬 · Autopilot · `/fleet`)에서 한도에 닿을 수 있다. 필요하면 Pro 이상 또는 조직 예산을 준비한다.
- [ ] 설치 숙제를 보냈다: **Git** + **GitHub Copilot 앱** + "워크숍 전에 한 번 로그인해 보기" + **Git 사용자 정보 설정**(`user.name` · `user.email`)
- [ ] 이 저장소를 GitHub에 올리고 **Settings → General → Template repository**를 켰다 (참가자가 **Use this template**으로 *내 레포*를 만들 수 있게)
- [ ] 참가자에게 **Fork를 쓰지 말라**고 안내했다 — 공개 원본의 포크는 공개 레포가 되어 Lab 11의 업무 결과물이 노출될 수 있다. 템플릿 복사본은 **Private**으로 만든다.
- [ ] README와 워크숍 가이드(`docs/workshop/index.html`)의 레포 URL(`junwoojeong100/github-copilot-hands-on`)이 실제 저장소 주소와 같은지 확인했다 — 다르면 두 파일의 `launch?open=` 링크, 출처 링크, 웹 주소(GitHub Pages)를 바꾼다
- [ ] 참가자에게 **가이드를 어떻게 전달할지** 정했다 — GitHub Pages(**Settings → Pages → Deploy from a branch → `main` / `/docs`**)로 링크를 주거나, `docs/workshop/index.html` 파일 하나를 그대로 전달한다 (인터넷 없이도 열린다). 진행자용 자료는 주소 끝에 `?facilitator=1`을 붙이면 보인다.
- [ ] (개발자 트랙) **Node.js 20 이상** 설치를 안내했다 — Lab 1·4·8의 개발자 변형과 Lab 10-B에서 필요

## D-7 — 선택 기능 준비 (보너스를 다룰 때만)

- [ ] (B6 브라우저 사용) 참가자 노트북에 **Node.js 22 이상**과 Chrome 또는 Edge가 있고, 브라우저에 **GitHub Copilot 확장 프로그램**을 설치할 수 있다 (회사 PC는 확장 설치 정책을 확인)
- [ ] (B7 컴퓨터 사용) macOS 참가자가 **Accessibility**와 **Screen Recording** 권한을 허용할 수 있다 (관리형 Mac은 관리자 정책 확인). 처음에는 **읽기 전용** 요청만 하도록 안내했다
- [ ] (B2 Office 파일 · B8 플러그인 · B9 보안 알림) 조직 정책에서 **Office 플러그인**과 **플러그인 설치**(`github-security` 포함)가 허용되어 있다. B9의 보안 알림은 **code scanning이 켜진 레포**(비공개 레포는 GitHub Code Security)가 필요하고 GitHub Enterprise Server는 지원하지 않는다
- [ ] (B11 내 모델 · Azure DevOps · WSL) API 키를 쓴다면 **참가자별 키**를 따로 준비하고 화면에 노출하지 않는다. Azure DevOps는 **Experimental → Azure DevOps integration**을 켤 수 있고 Microsoft 계정에 접근 권한이 있어야 하며, WSL은 WSL 2 배포판과 그 안의 `gh auth login`이 준비되어 있어야 한다
- [ ] 공개 미리보기 기능은 **전날 진행자가 직접 한 번 실행**해 메뉴 이름과 동작을 확인했다 — 되지 않으면 해당 보너스를 *진행자 시연*으로 대체한다

## D-3 — 내 레포 만들기

- [ ] 참가자가 **Use this template → Create a new repository**로 **Private** 레포를 만들었다
  - 회사(관리형) 계정이라 개인 레포를 만들 수 없다면: 조직 안에 참가자별 레포를 미리 만들어 주거나, 공유 레포에 참가자별 브랜치 접두사를 정하거나, Lab 10을 *진행자 시연*으로 대체한다
- [ ] 참가자가 앱에서 내 레포를 **Add GitHub repository**로 연결해 봤다
- [ ] (10-B를 한다면) 내 레포에서 **Actions**와 **Issues**가 켜져 있다 — 템플릿 복사본은 기본으로 켜진다

## D-1 — 환경

- [ ] 진행자 본인이 **이번 주에** 참가자와 같은 OS에서 **Lab 0~10을 직접 완주**했다 (UI는 계속 바뀐다). 특히 확인:
  - [ ] 새 worktree 세션에서 *커밋한* `.github` 설정이 보이는가 (Lab 5 → Lab 8)
  - [ ] **Create PR** · **PR** 화면, **Agent Merge** 위치
  - [ ] Lab 9의 **딥링크**가 앱을 열고 자동화 대화상자를 채우는가
  - [ ] **Customize → MCP**에서 Microsoft Learn을 추가하는 화면 이름
  - [ ] Lab 7의 Learn 검색 결과 (제품 혼재 여부)
  - [ ] (개발자 트랙) Lab 1·4·8의 **개발자 변형**과 Lab 10-B가 Node.js 20 이상에서 그대로 도는가 (`node --test`)
- [ ] 내 결과물 스크린샷을 **시연 보험**으로 저장했다
- [ ] 행사장 와이파이에서 `github.com` · Copilot 엔드포인트 · `learn.microsoft.com`(Lab 7)이 열린다 (플랜 B로 핫스팟도 테스트)
- [ ] 프로젝터 노트북에 앱 설치 · 로그인 · 내 레포 연결을 마쳤다
- [ ] [정답지](answer-key.md)를 열어 두었다 (숫자 확인용)

## 당일 — 장소 세팅 (시작 30분 전)

- [ ] 짝 배정: **드라이버**가 입력하고 **내비게이터**가 체크포인트를 낭독, 랩마다 교대
- [ ] 화면/벽에 규칙 게시: *"여러분의 결과는 옆 사람과도, 저와도 다릅니다. 우리는 단어가 아니라 속성을 확인합니다."*
- [ ] 세 가지 규칙 게시: ① 승인 창은 읽고 승인한다 ② 일이 바뀌면 새 세션 ③ 숫자와 사실은 한 번은 직접 확인한다
- [ ] (트랙을 나눈다면) 참가자가 가이드 맨 위에서 **비개발자 · 개발자 트랙**을 고르게 했다 — 주소 끝에 `?track=nondev` 또는 `?track=dev`를 붙인 링크를 나눠 줘도 된다. 개발자 변형은 Lab 1 +10분 · Lab 4 +10분 · Lab 8 +15분이고, Lab 2·3은 개발자에게 선택이다
- [ ] 타임박스 게시:

| 블록 | 시간 |
| --- | --- |
| 환영 + 개념편 | 25분 |
| Lab 0 세팅 | 20분 (버퍼 +10) |
| Lab 1~2 | 35분 |
| Lab 3~4 | 55분 |
| 휴식 | 10분 |
| Lab 5~7 | 60분 |
| 점심 / 휴식 | 별도 |
| Lab 8~9 | 50분 |
| Lab 10 (+ 10-B) | 30분 (+20분) |
| Lab 11 + 발표 | 50분 |

## 문제 발생 시 — 플랜 B 사다리

1. **한 명이 로그인 불가** → 내비게이터로 짝 배치, 휴식 시간에 해결
2. **Git 미설치** → 설치(~3분) → 앱 재시작, 그동안 짝 화면 관찰
3. **커밋이 "Please tell me who you are"** → 에이전트에게 git `user.name` · `user.email` 설정을 시키거나 `git config --global`
4. **크레딧·한도 소진** → 가벼운 모델과 낮은 강도로 변경, Lab 8의 병렬·`/fleet`은 진행자 시연으로 전환
5. **와이파이가 Copilot을 차단** → 핫스팟; 전면 차단이면 스크린샷 기반 시연으로 전환
6. **worktree 세션에서 설정이 안 보임** → 커밋 누락인지(`git log`), **Base branch**가 맞는지 확인; 급하면 Lab 8을 *Current checkout* 세션 3개 순차 실행으로 대체
7. **MCP 서버가 정책으로 차단** → Lab 7을 진행자 시연으로 대체 (정답지의 URL 예시 사용)
8. **push·PR 권한 문제** → Lab 10을 `AGENTS.md` + 규칙 시험 + `/review`까지로 줄이고 PR은 진행자 시연
9. **프로젝터에서 이상한 답변** → 최고의 교육 순간: 4요소 요청을 현장에서 함께 디버깅
10. **진도가 빠른 참가자** → 💪 *더 해보기*와 보너스 랩으로 안내
11. **공개 미리보기 기능이 동작하지 않음** → 해당 보너스를 진행자 시연이나 스크린샷으로 대체하고 본 랩(Lab 0~11)은 그대로 진행
