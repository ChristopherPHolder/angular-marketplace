import type { Plan } from './plan';
import { PLAN_PERIOD_OPTIONS, PLAN_STATUSES } from './plan-options';
import { listOf, money, number, object, oneOf, text } from './readers';

const read = object<Plan>(
  {
    id: text,
    status: oneOf(PLAN_STATUSES),
    name: text,
    price: money,
    period: oneOf(PLAN_PERIOD_OPTIONS),
    features: listOf(text),
    trialDays: number,
    subscribers: number,
  },
  {
    summary: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readPlan(value: unknown): Plan | undefined {
  return read(value);
}
