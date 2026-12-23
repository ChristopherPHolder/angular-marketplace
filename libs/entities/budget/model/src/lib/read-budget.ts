import type { Budget } from './budget';
import { BUDGET_PERIOD_OPTIONS, BUDGET_STATUSES } from './budget-options';
import { moment, money, number, object, oneOf, text } from './readers';

const read = object<Budget>(
  {
    id: text,
    status: oneOf(BUDGET_STATUSES),
    title: text,
    companyId: text,
    companyName: text,
    period: oneOf(BUDGET_PERIOD_OPTIONS),
    amount: money,
    spent: money,
    warnAt: number,
    ownerId: text,
    ownerName: text,
    startsAt: moment,
    endsAt: moment,
  },
  {
    team: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readBudget(value: unknown): Budget | undefined {
  return read(value);
}
