import type { VenueEvent } from '@marketplace/entities/venue-event/model';
import type { HallPlan } from '@marketplace/toolkit/hall-plan';
import { placesWithoutPrice } from './zone-numbers';

const DAY = 24 * 60 * 60 * 1000;
/** Holds nobody asked for until then are better sold. */
const DAYS_TO_ASK = 7;

export type EventStepKind =
  | 'plan-hall'
  | 'set-prices'
  | 'price-the-rest'
  | 'open-doors'
  | 'describe'
  | 'announce'
  | 'start-selling'
  | 'ask-about-holds'
  | 'finish';

export interface EventStep {
  readonly kind: EventStepKind;
  /** Nothing can be sold before this is done. */
  readonly isBlocking: boolean;
  /** How many places or holds it is about. */
  readonly count?: number;
}

/** What is still to do for an event, the most important first. */
export function eventSteps(
  event: VenueEvent,
  plan: HallPlan | undefined,
  now: Date,
): readonly EventStep[] {
  const { status, zones, doorsAt, description, holds = [] } = event;
  if (status === 'over' || status === 'cancelled') return [];
  if (Date.parse(event.endsAt) < now.getTime())
    return [{ kind: 'finish', isBlocking: false }];

  const steps: EventStep[] = [];
  const isSelling = status === 'on-sale' || status === 'paused';
  if (plan && !plan.parts.length) {
    steps.push({ kind: 'plan-hall', isBlocking: true });
  } else if (!zones.some(({ places }) => places.length)) {
    steps.push({ kind: 'set-prices', isBlocking: true });
  } else {
    const count = plan ? placesWithoutPrice(plan, event) : 0;
    if (count) steps.push({ kind: 'price-the-rest', isBlocking: false, count });
  }
  const isReady = !steps.some(({ isBlocking }) => isBlocking);
  if (status === 'draft' && isReady)
    steps.push({ kind: 'announce', isBlocking: false });
  if (status === 'announced' && isReady)
    steps.push({ kind: 'start-selling', isBlocking: false });
  const isSoon = Date.parse(event.startsAt) - now.getTime() < DAYS_TO_ASK * DAY;
  const waiting = holds.filter(
    ({ until }) => until === undefined || Date.parse(until) > now.getTime(),
  ).length;
  if (isSelling && isSoon && waiting)
    steps.push({ kind: 'ask-about-holds', isBlocking: false, count: waiting });
  if (!doorsAt) steps.push({ kind: 'open-doors', isBlocking: false });
  if (!description) steps.push({ kind: 'describe', isBlocking: false });
  return steps;
}
