// 정답 예시(진행자용). 참가자 레포에는 복사하지 않거나, 실습이 끝난 뒤에 비교용으로만 사용하세요.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function parseCsv(text) {
  const [header, ...lines] = text.trim().split(/\r?\n/);
  const keys = header.split(',');
  return lines.map((line) => {
    const cells = line.split(',');
    return Object.fromEntries(keys.map((key, i) => [key, cells[i]]));
  });
}

// "마스킹 테이프 세트" / "마스킹테이프세트" 같은 띄어쓰기 변형을 대표 표기로 통일한다.
const CANONICAL_PRODUCTS = { 마스킹테이프세트: '마스킹테이프 세트' };

export function normalizeProduct(name) {
  const tidy = name.trim().replace(/\s+/g, ' ');
  return CANONICAL_PRODUCTS[tidy.replace(/ /g, '')] ?? tidy;
}

export function toOrder(row) {
  const blank = (value) => value === undefined || value.trim() === '';
  const quantity = blank(row['수량']) ? NaN : Number(row['수량']);
  const unitPrice = blank(row['단가']) ? NaN : Number(row['단가']);
  return {
    id: Number(row['주문번호']),
    product: normalizeProduct(row['상품']),
    channel: row['채널'].trim(),
    quantity,
    unitPrice,
    needsReview: !(quantity > 0) || !(unitPrice > 0),
  };
}

export function dedupeRows(rows) {
  const seen = new Set();
  return rows.filter((row) => {
    const key = JSON.stringify(row);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function sumBy(orders, key) {
  const totals = {};
  for (const order of orders) {
    totals[order[key]] = (totals[order[key]] ?? 0) + order.quantity * order.unitPrice;
  }
  return totals;
}

export function buildReport(csvText) {
  const orders = dedupeRows(parseCsv(csvText)).map(toOrder);
  const valid = orders.filter((order) => !order.needsReview);
  return {
    byProduct: sumBy(valid, 'product'),
    byChannel: sumBy(valid, 'channel'),
    total: valid.reduce((sum, order) => sum + order.quantity * order.unitPrice, 0),
    needsReview: orders.filter((order) => order.needsReview),
  };
}

function main() {
  const path = process.argv[2];
  if (!path) {
    console.error('사용법: node report.mjs <orders.csv>');
    process.exit(1);
  }
  console.log(JSON.stringify(buildReport(readFileSync(path, 'utf8')), null, 2));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
