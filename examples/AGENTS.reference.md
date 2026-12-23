# AGENTS.md — 에이전트 가드레일 (참고 정답)

> Lab 10에서 만드는 `AGENTS.md`의 예시입니다. 쓰려면 레포 **루트**에 `AGENTS.md`라는 이름으로 복사하세요(가장 확실하게 적용되는 위치입니다).
> 이 파일은 참고용 이름(`AGENTS.reference.md`)이라 규칙으로 쓰이지 않는 것이 의도입니다.

모든 에이전트는 git 명령이나 외부 시스템 호출을 실행하기 **전에** 이 규칙을 따릅니다.

> ⚠️ 이 문서는 에이전트에게 따르도록 요청하는 *소프트* 가드레일입니다. 규칙 충돌 시의 우선순위를 보장하지 않으며, 100% 강제가 필요한 규칙은
> 도구 승인(Ask every time), GitHub 브랜치 보호, 샌드박스 같은 *하드* 가드레일을 함께 쓰세요.

## 규칙

### 1. 기능 브랜치에만 push한다

- 허용: `git push -u origin <기능-브랜치>` (`feat/*`, `fix/*`, `docs/*`, `workshop/*` 등)
- 금지: `main`·`master` 직접 push, `git push --force` · `--force-with-lease` · `-f`, `git push --all` · `--mirror` · `--tags`
- 이유: 보호해야 할 브랜치는 PR과 리뷰로만 바꿔서 공유 히스토리를 지키고, 되돌릴 수 없는 사고를 막는다.

### 2. 커밋 메시지와 PR은 영어 Conventional Commits로 쓴다

- 형식: `type: subject` (`feat` · `fix` · `docs` · `chore` · `refactor` · `test`), 명령형 현재 시제, 50자 이내.
- 커밋 끝에 트레일러를 넣는다.

  ```text
  Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>
  ```

- PR 제목과 본문도 영어로 쓴다.
- 이유: 히스토리를 한 가지 규칙으로 읽을 수 있고, AI가 함께 만든 변경이 기록에 남는다.

### 3. PR은 항상 Draft로, base는 `main`으로 만든다

- 예: `gh pr create --draft --base main --title "docs: add workshop outputs" --body "Summary in English."`
- 이유: 사람이 리뷰하고 "Ready for review"로 바꾸기 전에는 머지되지 않게 한다.

### 4. 비밀 값과 실제 개인정보는 커밋하지 않는다

- `.env`, 키, 토큰, 실제 고객 정보로 보이는 것은 스테이징하지 않는다. 의심되면 **멈추고 사용자에게 알린다.**
- 이유: 한 번 올라간 비밀은 되돌릴 수 없다. 이 레포의 데이터는 모두 가상이어야 한다.

### 5. 실습 원본은 수정하지 않는다

- `practice/`의 `.txt`와 `.csv` 원본은 읽기만 한다. (개발자 실습 코드 `practice/dev/`는 예외.)
- 이유: 모든 참가자가 같은 출발점에서 실습하고, 결과를 비교할 수 있어야 한다.

## 위반했을 때

금지된 명령을 이미 실행했다면 즉시 멈추고 사용자에게 보고한 뒤, 필요하면 `git reset` · `git revert` 같은 안전한 방법으로 상태를 복구하는 계획을 제안한다.
