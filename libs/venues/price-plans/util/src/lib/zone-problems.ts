import type { PriceZone } from '@marketplace/entities/venue-event/model';

export interface ZoneProblem {
  readonly zoneId: string;
  /** In English, for people. */
  readonly text: string;
  /** It can't be saved like this. */
  readonly isSerious: boolean;
}

/** What is wrong with prices, one thing for each of them at most. */
export function zoneProblems(
  zones: readonly PriceZone[],
): readonly ZoneProblem[] {
  const names = zones.map(({ name }) => name.trim().toLowerCase());
  return zones.flatMap((zone, index): ZoneProblem[] => {
    const say = (text: string, isSerious = true) => [
      { zoneId: zone.id, text, isSerious },
    ];
    if (!names[index]) return say('It needs a name');
    if (names.indexOf(names[index]) !== index)
      return say('Another price has this name');
    if (zone.reduced && zone.reduced.amount >= zone.price.amount)
      return say('The reduced price isn’t lower');
    return zone.places.length ? [] : say('No place has this price yet', false);
  });
}
