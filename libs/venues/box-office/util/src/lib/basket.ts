import type { PriceZone } from '@marketplace/entities/venue-event/model';
import {
  HallPlan,
  groupFinder,
  hasPlace,
} from '@marketplace/toolkit/hall-plan';
import { Money, sumMoney } from '@marketplace/toolkit/money';

/** What somebody chose, before it is theirs. */
export interface Basket {
  /** Seats, and each area to stand in once. */
  readonly chosen: readonly string[];
  /** How many people stand in an area. One without an entry. */
  readonly standing?: ReadonlyMap<string, number>;
  /** How many of a price group pay the reduced price. */
  readonly reduced?: ReadonlyMap<string, number>;
}

export interface BasketLine {
  readonly zone: PriceZone;
  /** The way a hold asks for them: an area once for each person. */
  readonly places: readonly string[];
  readonly reduced: number;
  readonly total: Money;
}

/** What it costs, by price group. A place without a price can't be sold, so it is left out. */
export function basketLines(
  plan: HallPlan,
  zones: readonly PriceZone[],
  { chosen, standing, reduced }: Basket,
): readonly BasketLine[] {
  const zoneOf = groupFinder(zones);
  const areas = new Set(
    plan.parts.filter(({ kind }) => kind === 'standing').map(({ id }) => id),
  );
  const wanted = chosen.flatMap((id) =>
    areas.has(id)
      ? Array.from({ length: standing?.get(id) ?? 1 }, () => id)
      : [id],
  );
  return zones.flatMap((zone) => {
    const places = wanted.filter((id) => zoneOf(id) === zone);
    if (!places.length) return [];
    const less = zone.reduced
      ? Math.min(reduced?.get(zone.id) ?? 0, places.length)
      : 0;
    const prices = places.map((_, index) =>
      zone.reduced && index < less ? zone.reduced : zone.price,
    );
    return [
      {
        zone,
        places,
        reduced: less,
        total: sumMoney(prices, zone.price.currency),
      },
    ];
  });
}

/** What the server is asked to keep. */
export function placesToHold(lines: readonly BasketLine[]): {
  readonly places: readonly string[];
  readonly reduced: readonly string[];
} {
  return {
    places: lines.flatMap(({ places }) => places),
    reduced: lines.flatMap(({ places, reduced }) => places.slice(0, reduced)),
  };
}

/** What is still there when somebody else was faster. */
export function withoutGone(
  chosen: readonly string[],
  gone: readonly string[],
): readonly string[] {
  return chosen.filter((id) => !hasPlace(gone, id));
}
