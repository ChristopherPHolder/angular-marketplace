import { Effect } from 'effect';
import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  activeHolds,
  isPlaceTaken,
  PlaceBooking,
  placesTaken,
  VENUE_EVENT_KIND,
  VenueEvent,
  VenueEventDraft,
  venueEventProblem,
} from '@marketplace/entities/venue-event/model';
import {
  DemoConnection,
  demoSource,
  rightNow,
} from '@marketplace/sources/demo/connection';
import { groupBy } from '@marketplace/toolkit/collections';
import {
  EMPTY_HALL,
  HallPlan,
  placesBehind,
} from '@marketplace/toolkit/hall-plan';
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
): DataSource<VenueEvent, VenueEventDraft> {
  const demo = connection.market(market);

  const planOf = (venueId: string): HallPlan =>
    demo.opened<{ id: string; plan: HallPlan }>('venue')?.get(venueId)?.plan ??
    demo.world.venues.venues.find(({ id }) => id === venueId)?.plan ??
    EMPTY_HALL;
  /** Those that count right now. One that has ended holds nothing. */
  const placesHeld = (event: VenueEvent, now: Date) =>
    new Set(
      placesBehind(
        planOf(event.venueId),
        activeHolds(event, now).flatMap(({ places }) => places),
      ),
    );
  const salesByEvent = () => {
    const sales =
      demo.opened<Sale>('ticket')?.all() ?? demo.world.venues.tickets;
    return groupBy(sales, ({ eventId }) => eventId);
  };
  const count = (
    event: VenueEvent,
    sales: readonly Sale[],
    now: Date,
  ): VenueEvent => {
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
  const table = demo.tableOf(VENUE_EVENT_KIND, makeVenueEvents, settle);
  const source = demoSource<VenueEvent, VenueEventDraft, VenueEventRecord>({
    kind: VENUE_EVENT_KIND,
    table,
    // Counted before anything is sorted, so that the fullest one can come first.
    select: (events, request, now) => {
      const sales = salesByEvent();
      const time = new Date(now);
      return VENUE_EVENT_KIND.select(
        events.map((event) => count(event, sales.get(event.id) ?? [], time)),
        request,
      );
    },
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,
    problem: (after, before, now) => {
      const time = new Date(now);
      const sales = salesByEvent().get(after.id) ?? [];
      const taken = sales.filter((sale) => isPlaceTaken(sale, time));
      if (before && before.venueId !== after.venueId && taken.length)
        return 'There are tickets for the other hall';
      // Somebody may have been quicker, or has it in their basket.
      const held = placesHeld(after, time);
      if (before && after.holds !== before.holds) {
        for (const place of placesHeld(before, time)) held.delete(place);
        if (taken.some(({ placeId }) => held.has(placeId)))
          return 'One of these places is sold or in somebody’s basket';
      }
      return venueEventProblem(after);
    },
  });
  const countAll = (events: readonly VenueEvent[]) =>
    Effect.map(rightNow, (now) => {
      const sales = salesByEvent();
      const time = new Date(now);
      return events.map((event) =>
        count(event, sales.get(event.id) ?? [], time),
      );
    });
  const countOne = (event: VenueEvent) =>
    Effect.map(countAll([event]), ([counted]) => counted);

  return {
    ...source,
    find: (ids) => Effect.flatMap(source.find(ids), countAll),
    create: (draft) => Effect.flatMap(source.create(draft), countOne),
    change: (id, changes) =>
      Effect.flatMap(source.change(id, changes), countOne),
  };
}
