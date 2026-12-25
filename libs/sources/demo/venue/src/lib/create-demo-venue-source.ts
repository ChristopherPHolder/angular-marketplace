import { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Venue,
  VENUE_KIND,
  VenueDraft,
  venueProblem,
} from '@marketplace/entities/venue/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { capacityOf } from '@marketplace/toolkit/hall-plan';
import { VenueRecord, makeVenues } from './make-venues';

/** Halls that live in memory. What people change stays until the server stops. */
export function createDemoVenueSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Venue, VenueDraft> {
  const demo = connection.market(market);

  const settle = (item: VenueRecord): Venue => ({
    ...item,
    addressName: item.addressId
      ? demo.nameOf('address', item.addressId)
      : undefined,
    capacity: capacityOf(item.plan),
  });
  const table = demo.tableOf(VENUE_KIND, makeVenues, settle);

  return demoSource<Venue, VenueDraft, VenueRecord>({
    kind: VENUE_KIND,
    table,
    begin: (draft, id) => ({
      status: 'draft',
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    problem: (after) => venueProblem(after),
  });
}
