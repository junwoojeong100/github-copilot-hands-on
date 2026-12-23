# Examples — 막혔을 때 비교하는 정답 설정 파일

Lab 5~10에서 *직접 만들어 보는* 설정 파일의 참고 정답입니다. 먼저 스스로 만들어 보고, 막혔을 때 **구조와 속성**을 비교하세요(그대로 베끼는 것보다 비교가 남습니다).

> ⚠️ 이 폴더의 파일은 **적용 설정이 아닙니다.** 앱이 읽는 설정은 레포의 `.github/`와 `AGENTS.md` 같은 *지정된 위치*의 파일이니, 쓰려면 아래 표대로 **복사**하세요. (연습 중에 에이전트가 이 폴더를 보고 따라 하지 않도록, 직접 만들기 전에는 열어 보지 마세요.)

| 이 파일 | Lab | 복사할 위치 | 무엇을 보여주나 |
| --- | --- | --- | --- |
| `solution-github/copilot-instructions.md` | 5 | `.github/copilot-instructions.md` | 항상 적용되는 규칙 — 한국어·TBD·`my-work/` 저장 |
| `solution-github/instructions/my-work-markdown.instructions.md` | 5 | `.github/instructions/my-work-markdown.instructions.md` | `applyTo` 글롭으로 특정 경로에만 적용하는 규칙 |
| `solution-github/skills/meeting-minutes/SKILL.md` | 5 | `.github/skills/meeting-minutes/SKILL.md` | 필요할 때만 불러오는 절차서 (`name` · `description` frontmatter) |
| `solution-github/agents/fact_checker.agent.md` | 6 | `.github/agents/fact_checker.agent.md` | `tools: ["read", "search"]`로 권한을 좁힌 읽기 전용 검토자 |
| `solution-github/mcp.json` | 7 | `.github/mcp.json` | 인증이 필요 없는 Microsoft Learn MCP 서버 |
| `AGENTS.reference.md` | 10 | **레포 루트의 `AGENTS.md`** (이름을 바꿔서) | 소프트 가드레일 5가지와 각각의 이유 |

복사한 뒤에는 **커밋**하세요. Lab 8의 병렬 세션(새 worktree)은 커밋된 내용에서 만들어집니다.

## Lab 1~4의 예시 산출물

Lab 1~4는 [ghcp-for-non-developers](https://github.com/junwoojeong100/ghcp-for-non-developers)와 같은 연습 파일을 쓰고, 그쪽 레포에 검증 실행의 실제 산출물이 있습니다 — [`examples/ko`](https://github.com/junwoojeong100/ghcp-for-non-developers/tree/main/examples/ko) (회의록 · 답장 템플릿 · 정제된 주문 데이터와 변경 로그 · 초대장 HTML 등). 같은 파일을 쓰더라도 프롬프트가 조금 다르고 결과는 매번 다르니, 단어가 아니라 *구조와 속성*을 비교하세요.

## 개발자 샘플 정답

Lab 10-B(`practice/dev/orders-report`)의 정답 예시는 진행자용으로 [`facilitator/solutions/report.fixed.mjs`](../facilitator/solutions/report.fixed.mjs)에 있습니다. 실습 전에는 보지 마세요.
