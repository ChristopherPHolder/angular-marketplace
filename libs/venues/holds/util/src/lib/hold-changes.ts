import type { PlaceHold } from '@marketplace/entities/venue-event/model';
import {
  HallPlan,
  moveToGroup,
  placesBehind,
} from '@marketplace/toolkit/hall-plan';

/** What somebody says about places they keep. */
export type HoldFacts = Pick<PlaceHold, 'name' | 'reason' | 'until' | 'note'>;

type Holds = readonly PlaceHold[];

/** Keeps places for somebody. Whoever had them before no longer does. */
export function addHold(
  plan: HallPlan,
  holds: Holds,
  facts: HoldFacts,
  places: readonly string[],
): Holds {
  const numbers = holds
    .map(({ id }) => Number(/^hold-(\d+)$/.exec(id)?.[1]))
    .filter(Number.isFinite);
  const id = `hold-${Math.max(0, ...numbers) + 1}`;
  return withPlaces(
    moveToGroup(plan, [...holds, { ...facts, id, places: [] }], id, places),
  );
}

/** More places for one that is there already. */
export function growHold(
  plan: HallPlan,
  holds: Holds,
  id: string,
  places: readonly string[],
): Holds {
  return withPlaces(moveToGroup(plan, holds, id, places));
}

/** Gives places back to everybody, whoever they were held for. */
export function releasePlaces(
  plan: HallPlan,
  holds: Holds,
  places: readonly string[],
): Holds {
  return withPlaces(moveToGroup(plan, holds, undefined, places));
}

export function changeHold(holds: Holds, id: string, facts: HoldFacts): Holds {
  return holds.map((hold) =>
    hold.id === id ? { id, places: hold.places, ...facts } : hold,
  );
}

export function releaseHold(holds: Holds, id: string): Holds {
  return holds.filter((hold) => hold.id !== id);
}

/**
 * What can't be chosen because it is sold or in somebody's basket. What is held
 * can: it could go to somebody else.
 */
export function soldPlaces(
  plan: HallPlan,
  unavailable: readonly string[],
  holds: Holds,
): readonly string[] {
  const held = new Set(
    placesBehind(
      plan,
      holds.flatMap(({ places }) => places),
    ),
  );
  return unavailable.filter((id) => !held.has(id));
}

const withPlaces = (holds: Holds) =>
  holds.filter(({ places }) => places.length);
