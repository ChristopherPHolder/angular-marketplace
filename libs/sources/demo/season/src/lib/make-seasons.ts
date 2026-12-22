import type { DemoStart } from '@marketplace/sources/demo/connection';

import type { Season } from '@marketplace/entities/season/model';

/** Without what is worked out each time: names that follow from the rest. */
export type SeasonRecord = Omit<Season, 'venueName'>;

/** Season tickets on the first day, the same ones every time the server starts. */
export function makeSeasons(demo: DemoStart): readonly SeasonRecord[] {
  const { seasons, tickets } = demo.world.venues;
  return seasons.map(
    ({ id, name, venueId, eventIds, discount, status }, index) => ({
      id,
      name,
      venueId,
      eventIds,
      discount,
      status,
      description:
        index % 2
          ? 'Pass it on when you can’t come.'
          : 'The same seat every time.',
      atMost: index === 1 ? 60 : undefined,
      sold: new Set(
        tickets
          .filter(({ seasonId }) => seasonId === id)
          .map(({ buyerId }) => buyerId),
      ).size,
      startsAt: demo.at(-60 - index * 5),
      endsAt: demo.at(status === 'ended' ? -10 : 12 + index),
      keepSeatUntil: status === 'on-sale' ? demo.at(-20 + index) : undefined,
    }),
  );
}
