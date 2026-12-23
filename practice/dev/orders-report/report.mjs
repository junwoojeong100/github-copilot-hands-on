// 주문 CSV에서 상품별·채널별 매출을 집계하는 간단한 리포트.
// 사용: node report.mjs ../../orders.csv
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

export function toOrders(rows) {
  return rows.map((row) => ({
    id: Number(row['주문번호']),
    product: row['상품'],
    channel: row['채널'],
    quantity: Number(row['수량']),
    unitPrice: Number(row['단가']),
  }));
}

function sumBy(orders, key) {
  const totals = {};
  for (const order of orders) {
    totals[order[key]] = (totals[order[key]] ?? 0) + order.quantity * order.unitPrice;
  }
  return totals;
}

export function buildReport(csvText) {
  const orders = toOrders(parseCsv(csvText));
  return {
    byProduct: sumBy(orders, 'product'),
    byChannel: sumBy(orders, 'channel'),
    total: orders.reduce((sum, order) => sum + order.quantity * order.unitPrice, 0),
  };
}

function main() {
  const path = process.argv[2];
  if (!path) {
    console.error('사용법: node report.mjs <orders.csv>');
    process.exit(1);
  }
  const report = buildReport(readFileSync(path, 'utf8'));
  console.log(JSON.stringify(report, null, 2));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
