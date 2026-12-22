import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { VenueEventSource } from '@marketplace/entities/venue-event/contract';
import {
  PlaceBooking,
  VenueEvent,
  VenueEventDraft,
  canVenueEventBecome,
  isPlaceTaken,
  placesTaken,
  selectVenueEvents,
  venueEventProblem,
  venueEventTitle,
} from '@marketplace/entities/venue-event/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { groupBy } from '@marketplace/toolkit/collections';
import { EMPTY_HALL, HallPlan } from '@marketplace/toolkit/hall-plan';
import type { Money } from '@marketplace/toolkit/money';
import { VenueEventRecord, makeVenueEvents } from './make-venue-events';

/** What this needs to know of a ticket. */
interface Sale extends PlaceBooking {
  readonly id: string;
  readonly eventId: string;
  readonly price: Money;
}

/**
 * Events that live in memory. How many places are left is counted whenever somebody asks:
 * a ticket may have been sold a moment ago, and a hold ends without anybody doing anything.
 */
export function createDemoVenueEventSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): VenueEventSource {
  const demo = connection.market(market);

  const planOf = (venueId: string): HallPlan =>
    demo.opened<{ id: string; plan: HallPlan }>('venue')?.get(venueId)?.plan ??
    demo.world.venues.venues.find(({ id }) => id === venueId)?.plan ??
    EMPTY_HALL;
  const salesByEvent = () => {
    const sales =
      demo.opened<Sale>('ticket')?.all() ?? demo.world.venues.tickets;
    return groupBy(sales, ({ eventId }) => eventId);
  };
  const count = (event: VenueEvent, sales: readonly Sale[]): VenueEvent => {
    const now = demo.now();
    const counted = sales.filter(
      (sale) => sale.status !== 'reserved' && isPlaceTaken(sale, now),
    );
    return {
      ...event,
      ...placesTaken(planOf(event.venueId), event, sales, now),
      sold: counted.length,
      inside: sales.filter(({ status }) => status === 'inside').length,
      revenue: demo.money(
        counted.reduce((sum, { price }) => sum + price.amount, 0),
      ),
    };
  };

  /** The numbers are only a start: they are counted again on the way out. */
  const settle = (item: VenueEventRecord): VenueEvent => ({
    unavailable: [],
    left: [],
    capacity: 0,
    sold: 0,
    ...item,
    venueName: demo.nameOf('venue', item.venueId),
    managerName: item.managerId
      ? demo.nameOf('user', item.managerId)
      : undefined,
  });
  const table = demo.table<VenueEvent>(
    'venue-event',
    venueEventTitle,
    (start) => makeVenueEvents(start).map(settle),
  );
  const source = demoSource<VenueEvent, VenueEventDraft, VenueEventRecord>({
    label: 'event',
    table,
    // Counted before anything is sorted, so that the fullest one can come first.
    select: (events, request) => {
      const sales = salesByEvent();
      return selectVenueEvents(
        events.map((event) => count(event, sales.get(event.id) ?? [])),
        request,
      );
    },
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,
    canBecome: canVenueEventBecome,
    problem: (after, before) => {
      const sales = salesByEvent().get(after.id) ?? [];
      const isSold = sales.some((sale) => isPlaceTaken(sale, demo.now()));
      return before && before.venueId !== after.venueId && isSold
        ? 'There are tickets for the other hall'
        : venueEventProblem(after);
    },
  });
  const countOne = (event: VenueEvent) =>
    count(event, salesByEvent().get(event.id) ?? []);

  return {
    ...source,
    find: async (ids) => {
      const sales = salesByEvent();
      return (await source.find(ids)).map((event) =>
        count(event, sales.get(event.id) ?? []),
      );
    },
    create: async (draft) => countOne(await source.create(draft)),
    change: async (id, changes) => countOne(await source.change(id, changes)),
  };
}
