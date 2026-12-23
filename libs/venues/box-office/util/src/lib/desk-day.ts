import type { Ticket } from '@marketplace/entities/ticket/model';
import { Money, sumMoney } from '@marketplace/toolkit/money';

export interface DeskTotal {
  /** Missing for tickets nobody wrote a desk on. */
  readonly desk?: string;
  readonly tickets: number;
  /** What has to be in the till. */
  readonly cash: Money;
  readonly card: Money;
  readonly total: Money;
}

type Sold = Pick<Ticket, 'status' | 'price' | 'desk' | 'paidWith'>;

/** What each desk sold. A ticket that was given back brings nothing, as the money went back too. */
export function deskTotals(
  tickets: readonly Sold[],
  currency: string,
): readonly DeskTotal[] {
  const kept = tickets.filter(isPaid);
  const desks = [...new Set(kept.map(({ desk }) => desk))].sort((one, other) =>
    // Those without a desk come last.
    one === undefined ? 1 : other === undefined ? -1 : one.localeCompare(other),
  );
  return desks.map((desk) => ({
    desk,
    ...totalOf(
      kept.filter((one) => one.desk === desk),
      currency,
    ),
  }));
}

export function totalOf(
  tickets: readonly Sold[],
  currency: string,
): Omit<DeskTotal, 'desk'> {
  const paid = tickets.filter(isPaid);
  const sum = (ones: readonly Sold[]) =>
    sumMoney(
      ones.map(({ price }) => price),
      currency,
    );
  return {
    tickets: paid.length,
    cash: sum(paid.filter(({ paidWith }) => paidWith === 'cash')),
    card: sum(paid.filter(({ paidWith }) => paidWith === 'card')),
    total: sum(paid),
  };
}

/** Whether somebody can bring it back. Whoever came in saw the show. */
export function canGiveBack({ status }: Pick<Ticket, 'status'>): boolean {
  return status === 'valid' || status === 'offered';
}

const isPaid = ({ status }: Pick<Ticket, 'status'>) =>
  status !== 'cancelled' && status !== 'reserved';
