import { Deadline, SellingRules } from '@marketplace/core/configuration/util';
import {
  ORDER_STATUSES,
  OrderStatus,
  nextOrderStatuses,
} from '@marketplace/entities/order/model';

/** A state in which a sale can stand still. */
export interface SaleStep {
  readonly status: OrderStatus;
  readonly label: string;
  /** Who everybody waits for, in English. */
  readonly waitsFor: string;
  /** What it becomes when things go on. */
  readonly next: OrderStatus;
  readonly canCancel: boolean;
  readonly deadline?: Deadline;
}

/** Something that happens when nobody does anything. */
export interface ComesByItself {
  readonly day: number;
  readonly status: OrderStatus;
  readonly what: 'starts' | 'reminds' | 'becomes';
}

const WAITS_FOR: Readonly<Partial<Record<OrderStatus, string>>> = {
  placed: 'The buyer has to pay',
  paid: 'The seller has to start',
  preparing: 'The seller has to send it',
  ready: 'The buyer has to pick it up',
  shipped: 'The carrier has to bring it',
};

export const saleSteps = ({
  deadlines = {},
}: SellingRules): readonly SaleStep[] =>
  ORDER_STATUSES.flatMap(({ value: status, label }) => {
    const [next, ...others] = nextOrderStatuses({ status });
    const waitsFor = WAITS_FOR[status];
    if (!next || !waitsFor) return [];
    const canCancel = others.includes('cancelled');
    return [
      { status, label, waitsFor, next, canCancel, deadline: deadlines[status] },
    ];
  });

/** The way of a sale nobody touches, until it stands still for good. */
export function ifNobodyActs(
  rules: SellingRules,
  start: OrderStatus,
): readonly ComesByItself[] {
  const steps = new Map(saleSteps(rules).map((step) => [step.status, step]));
  const story: ComesByItself[] = [{ day: 0, status: start, what: 'starts' }];
  let day = 0;
  let step = steps.get(start);
  while (step?.deadline) {
    const { days, then } = step.deadline;
    day += days;
    if (then === 'remind') {
      story.push({ day, status: step.status, what: 'reminds' });
      break;
    }
    const status = then === 'cancel' ? 'cancelled' : step.next;
    story.push({ day, status, what: 'becomes' });
    step = steps.get(status);
  }
  return story;
}
