/** Points somebody got, or gave away for something (less than nothing). */
export interface PointsEntry {
  readonly id: string;
  readonly at: string;
  readonly points: number;
  /** What for: the number of an order, or the name of a reward. */
  readonly what: string;
  readonly kind: 'order' | 'reward';
}

export interface Ledger {
  readonly balance: number;
  /** The next points that are lost if nobody uses them. */
  readonly expiring?: { readonly points: number; readonly on: string };
  /** Newest first, with what was there afterwards. Points that expired are lines too. */
  readonly lines: readonly LedgerLine[];
}

export interface LedgerLine extends Omit<PointsEntry, 'kind'> {
  readonly kind: PointsEntry['kind'] | 'expired';
  readonly balance: number;
}

interface Lot {
  left: number;
  readonly entry: PointsEntry;
  readonly until: string;
}

/**
 * Goes through everything that happened, oldest first. Whoever uses points uses
 * the oldest ones, so as few as possible are lost.
 */
export function ledgerOf(
  entries: readonly PointsEntry[],
  validMonths: number,
  now: Date,
): Ledger {
  const lots: Lot[] = [];
  const lines: LedgerLine[] = [];
  const balance = () => lots.reduce((sum, { left }) => sum + left, 0);
  const expireUntil = (moment: string) => {
    for (const lot of lots) {
      if (!lot.left || lot.until > moment) continue;
      const { left: lost, entry } = lot;
      lot.left = 0;
      lines.push({
        id: `${entry.id}/expired`,
        at: lot.until,
        points: -lost,
        what: entry.what,
        kind: 'expired',
        balance: balance(),
      });
    }
  };
  for (const entry of [...entries].sort((one, other) =>
    one.at < other.at ? -1 : 1,
  )) {
    expireUntil(entry.at);
    if (entry.points >= 0) {
      const until = monthsLater(entry.at, validMonths);
      lots.push({ left: entry.points, entry, until });
    } else take(lots, -entry.points);
    lines.push({ ...entry, balance: balance() });
  }
  expireUntil(now.toISOString());
  const next = lots.find(({ left }) => left > 0);
  return {
    balance: balance(),
    ...(next ? { expiring: { points: next.left, on: next.until } } : {}),
    lines: lines.reverse(),
  };
}

function take(lots: readonly Lot[], points: number): void {
  let open = points;
  for (const lot of lots) {
    const used = Math.min(lot.left, open);
    lot.left -= used;
    open -= used;
  }
}

/** The 31st of a month becomes the last day of a shorter one. */
function monthsLater(from: string, months: number): string {
  const date = new Date(from);
  const day = date.getUTCDate();
  date.setUTCMonth(date.getUTCMonth() + months);
  if (date.getUTCDate() !== day) date.setUTCDate(0);
  return date.toISOString();
}
