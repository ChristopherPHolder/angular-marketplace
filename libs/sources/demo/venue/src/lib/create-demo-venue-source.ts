import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { VenueSource } from '@marketplace/entities/venue/contract';
import {
  Venue,
  VenueDraft,
  canVenueBecome,
  venueTitle,
  selectVenues,
  venueProblem,
} from '@marketplace/entities/venue/model';
import { capacityOf } from '@marketplace/toolkit/hall-plan';
import { VenueRecord, makeVenues } from './make-venues';

/** Halls that live in memory. What people change stays until the server stops. */
export function createDemoVenueSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): VenueSource {
  const demo = connection.market(market);

  const settle = (item: VenueRecord): Venue => ({
    ...item,
    addressName: item.addressId
      ? demo.nameOf('address', item.addressId)
      : undefined,
    capacity: capacityOf(item.plan),
  });
  const table = demo.table<Venue>('venue', venueTitle, (start, chance) =>
    makeVenues(start, chance).map(settle),
  );

  return demoSource<Venue, VenueDraft, VenueRecord>({
    label: 'hall',
    table,
    select: selectVenues,
    begin: (draft, id) => ({
      status: 'draft',
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    canBecome: canVenueBecome,
    problem: (after) => venueProblem(after),
  });
}
