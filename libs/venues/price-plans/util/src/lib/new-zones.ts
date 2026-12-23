import type { PriceZone } from '@marketplace/entities/venue-event/model';
import {
  HallPlan,
  HallPoint,
  capacityIn,
  moveToGroup,
  placesIn,
  sightOf,
} from '@marketplace/toolkit/hall-plan';

/** So many colors tell prices apart. After that they start again. */
const COLORS = 8;
/** What one step closer to the stage costs more. */
const STEP = 0.35;

/** Something with one price, whatever is around it: a row, a table or an area. */
interface Block {
  readonly id: string;
  readonly places: number;
  readonly distance: number;
}

/** A price nobody has yet, in a color that isn't used. */
export function newZone(
  zones: readonly PriceZone[],
  name: string,
  price: PriceZone['price'],
): PriceZone {
  const numbers = zones.map(({ id }) => Number(/^zone-(\d+)$/.exec(id)?.[1]));
  const used = new Set(zones.map(({ color }) => color));
  const colors = Array.from({ length: COLORS }, (_, n) => String(n + 1));
  return {
    id: `zone-${Math.max(0, ...numbers.filter(Number.isFinite)) + 1}`,
    name,
    color:
      colors.find((color) => !used.has(color)) ?? colors[zones.length % COLORS],
    price,
    places: [],
  };
}

/**
 * Prices to start from: about as many places for each of them, the most
 * expensive ones closest to the stage. Rows and tables stay together.
 *
 * @param names from the front to the back
 * @param price of the cheapest places
 */
export function zonesByDistance(
  plan: HallPlan,
  names: readonly string[],
  price: PriceZone['price'],
): readonly PriceZone[] {
  const blocks = blocksOf(plan).sort(
    (one, other) => one.distance - other.distance,
  );
  const share =
    blocks.reduce((sum, { places }) => sum + places, 0) / names.length;
  const places = names.map((): string[] => []);
  let before = 0;
  for (const block of blocks) {
    // Whichever share its middle is in.
    const middle = before + block.places / 2;
    const index = Math.min(names.length - 1, Math.floor(middle / share));
    places[index]?.push(block.id);
    before += block.places;
  }
  const zones = names.reduce<readonly PriceZone[]>(
    (all, name, index) => [
      ...all,
      newZone(all, name, {
        ...price,
        amount: Math.round(
          price.amount * (1 + STEP * (names.length - 1 - index)),
        ),
      }),
    ],
    [],
  );
  return zones.reduce(
    (all, { id }, index) => moveToGroup(plan, all, id, places[index]),
    zones,
  );
}

/** Every price up or down, in whole numbers and never below zero. */
export function scalePrices(
  zones: readonly PriceZone[],
  percent: number,
): readonly PriceZone[] {
  const scaled = (price: PriceZone['price']) => ({
    ...price,
    amount: Math.max(0, Math.round(price.amount * (1 + percent / 100))),
  });
  return zones.map((zone) => ({
    ...zone,
    price: scaled(zone.price),
    ...(zone.reduced && { reduced: scaled(zone.reduced) }),
  }));
}

function blocksOf(plan: HallPlan): Block[] {
  const distanceTo = (points: readonly HallPoint[]) =>
    points.reduce(
      (sum, point) => sum + (sightOf(plan, point)?.distance ?? point.y),
      0,
    ) / (points.length || 1);
  return plan.parts.flatMap((part): Block[] => {
    if (part.kind !== 'rows') {
      return [
        {
          id: part.id,
          places: capacityIn(part),
          distance: distanceTo([part.at]),
        },
      ];
    }
    const seats = placesIn(part);
    return part.rows.map(({ name }) => {
      const inRow = seats.filter(({ row }) => row === name);
      return {
        id: `${part.id}/${name}`,
        places: inRow.length,
        distance: distanceTo(inRow),
      };
    });
  });
}
