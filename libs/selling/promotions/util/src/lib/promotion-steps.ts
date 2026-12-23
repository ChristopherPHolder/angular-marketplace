import type { NextStep } from '@marketplace/core/processes/util';
import type {
  Promotion,
  PromotionStatus,
} from '@marketplace/entities/promotion/model';

type Step = NextStep<PromotionStatus>;

const START: Step = { value: 'active', label: 'Start now' };
const END: Step = { value: 'ended', label: 'End it', isFinal: true };

/** What its seller can do with it at this moment. */
export function promotionSteps(
  { status, startsAt, endsAt }: Promotion,
  now = new Date(),
): readonly Step[] {
  switch (status) {
    case 'draft':
      if (Date.parse(endsAt) < now.getTime()) return [];
      return Date.parse(startsAt) > now.getTime()
        ? [{ value: 'planned', label: 'Plan the promotion' }, START]
        : [START];
    case 'planned':
      return [
        START,
        { value: 'ended', label: 'Cancel the promotion', isFinal: true },
      ];
    case 'active':
      return [{ value: 'paused', label: 'Pause' }, END];
    case 'paused':
      return [{ value: 'active', label: 'Continue' }, END];
    case 'ended':
      return [];
  }
}

/** What it is right after somebody sends it off: running, or waiting for its first day. */
export function statusFrom(
  startsAt: string,
  now = new Date(),
): 'active' | 'planned' {
  return Date.parse(startsAt) > now.getTime() ? 'planned' : 'active';
}
