import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildReport } from './report.mjs';

const csv = readFileSync(new URL('../../orders.csv', import.meta.url), 'utf8');
const report = buildReport(csv);

test('완전히 동일한 중복 행(주문 1007)은 한 번만 집계한다', () => {
  assert.equal(report.byProduct['도트 노트 A5'], 60000);
});

test('상품명 표기 변형(띄어쓰기 차이)을 하나로 합쳐 집계한다', () => {
  assert.equal(report.byProduct['마스킹테이프 세트'], 44500);
  assert.equal(Object.keys(report.byProduct).length, 6);
});

test('수량이 비었거나 음수이거나 단가가 빈 행은 합계에서 빼고 needsReview로 돌려준다', () => {
  const ids = report.needsReview.map((order) => order.id).sort((a, b) => a - b);
  assert.deepEqual(ids, [1005, 1008, 1018]);
});

test('채널별 매출과 전체 합계가 맞다', () => {
  assert.deepEqual(report.byChannel, { 웹: 230300, 매장: 39550, 팝업: 25900 });
  assert.equal(report.total, 295750);
});
