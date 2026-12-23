# orders-report — Lab 10-B 개발자 심화용 실습 코드

주문 CSV(`../../orders.csv`)로 상품별·채널별 매출을 집계하는 아주 작은 Node.js 스크립트입니다.
**일부러 버그가 들어 있습니다.** 테스트 4개가 모두 실패하는 것이 정상 상태입니다.

```bash
node --version      # 20 이상 (의존성 설치 없음)
npm test            # 또는: node --test
npm start           # 현재(버그 있는) 리포트 출력
```

- 목표: 테스트가 요구하는 동작(중복 제거 · 상품명 통일 · 이상 행 분리)을 구현해 테스트를 통과시키기
- 규칙: **`report.test.mjs`는 고치지 않습니다.** 테스트가 명세입니다.
- 진행 방법은 [가이드의 Lab 10-B](https://junwoojeong100.github.io/github-copilot-hands-on/workshop/#lab-10-dev)를 따라 하세요.
