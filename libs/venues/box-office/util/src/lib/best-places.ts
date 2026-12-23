import { PriceZone, VenueEvent } from '@marketplace/entities/venue-event/model';
import {
  HallPlace,
  HallPlan,
  groupFinder,
  placesOf,
  sightOf,
} from '@marketplace/toolkit/hall-plan';

type Selling = Pick<VenueEvent, 'zones' | 'unavailable' | 'left'>;

export interface PlaceWish {
  readonly people: number;
  /** Any price group without it. */
  readonly zoneId?: string;
}

/** A seat to the side is as good as one so many meters further back for each degree. */
const METERS_FOR_A_DEGREE = 0.08;
/** Nobody buys a single seat between two groups. */
const COST_OF_A_GAP = 3;

/**
 * The best places next to each other that are free: near the stage and in the middle,
 * without leaving one seat alone. In an area to stand in, the area once for each person.
 * Nothing when so many can't stay together. Seats for wheelchairs are never given away
 * like this, and neither are those that don't see everything.
 */
export function bestPlaces(
  plan: HallPlan,
  { zones, unavailable, left }: Selling,
  { people, zoneId }: PlaceWish,
): readonly string[] {
  if (people < 1) return [];
  const zoneOf = groupFinder(zones);
  const isWanted = (zone: PriceZone | undefined) =>
    zone !== undefined && (!zoneId || zone.id === zoneId);
  const gone = new Set(unavailable);
  const isFree = ({ id, mark }: HallPlace) => !mark && !gone.has(id);

  const choices = freeRuns(placesOf(plan), isFree)
    .flatMap((run) => groupsIn(run, people))
    // A row can belong to two prices.
    .filter(({ places }) => places.every(({ id }) => isWanted(zoneOf(id))))
    .map(({ places, gaps }) => ({
      ids: places.map(({ id }) => id),
      cost: average(places.map((one) => farness(plan, one))) + gaps,
    }));
  const best = choices.sort((one, other) => one.cost - other.cost)[0];
  if (best) return best.ids;

  const area = plan.parts.find(
    (part) =>
      part.kind === 'standing' &&
      isWanted(zoneOf(part.id)) &&
      (left.find(({ partId }) => partId === part.id)?.places ?? 0) >= people,
  );
  return area ? Array.from({ length: people }, () => area.id) : [];
}

/** Free seats without anything in between. Rows and tables are never mixed. */
function freeRuns(
  places: readonly HallPlace[],
  isFree: (place: HallPlace) => boolean,
): readonly (readonly HallPlace[])[] {
  const runs: HallPlace[][] = [];
  let before: HallPlace | undefined;
  for (const place of places) {
    const isNext =
      before?.partId === place.partId &&
      before.row === place.row &&
      isFree(before);
    if (isFree(place)) {
      if (isNext) runs[runs.length - 1].push(place);
      else runs.push([place]);
    }
    before = place;
  }
  return runs;
}

function groupsIn(run: readonly HallPlace[], people: number) {
  return Array.from(
    { length: Math.max(0, run.length - people + 1) },
    (_, start) => {
      const after = run.length - start - people;
      return {
        places: run.slice(start, start + people),
        gaps:
          (start === 1 ? COST_OF_A_GAP : 0) + (after === 1 ? COST_OF_A_GAP : 0),
      };
    },
  );
}

/** Without a stage, the front of the hall is where everybody looks. */
function farness(plan: HallPlan, place: HallPlace): number {
  const sight = sightOf(plan, place);
  return sight
    ? sight.distance + sight.angle * METERS_FOR_A_DEGREE
    : place.y + Math.abs(place.x - plan.width / 2) / 4;
}

const average = (numbers: readonly number[]) =>
  numbers.reduce((sum, one) => sum + one, 0) / numbers.length;
