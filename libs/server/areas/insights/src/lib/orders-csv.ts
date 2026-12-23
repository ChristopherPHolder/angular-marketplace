import { Order } from '@marketplace/entities/order/model';

const COLUMNS: readonly (readonly [string, (order: Order) => unknown])[] = [
  ['Number', ({ number }) => number],
  ['Placed', ({ placedAt }) => placedAt.slice(0, 10)],
  ['Status', ({ status }) => status],
  ['Buyer', ({ buyerName }) => buyerName],
  ['Pieces', ({ lines }) => lines.reduce((all, one) => all + one.quantity, 0)],
  ['Total', ({ total }) => total.amount],
  ['Currency', ({ total }) => total.currency],
];

/** One line per order, for any spreadsheet. */
export function ordersCsv(orders: readonly Order[]): string {
  return [
    COLUMNS.map(([name]) => name),
    ...orders.map((order) => COLUMNS.map(([, valueOf]) => valueOf(order))),
  ]
    .map((cells) => cells.map(cell).join(','))
    .join('\r\n');
}

/** A spreadsheet runs what starts like a formula, and buyers choose their name. */
function cell(value: unknown): string {
  if (typeof value === 'number') return String(value);
  const text = String(value).replaceAll('"', '""');
  return `"${/^[=+\-@\t\r]/.test(text) ? `'${text}` : text}"`;
}
