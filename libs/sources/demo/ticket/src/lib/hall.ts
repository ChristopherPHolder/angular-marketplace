import { NotFound } from '@marketplace/core/sources/util';
import { VenueEvent, zoneAt } from '@marketplace/entities/venue-event/model';
import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { HallPlan, placeName } from '@marketplace/toolkit/hall-plan';

const WORDS = {
  en: ['row', 'seat'],
  de: ['Reihe', 'Platz'],
  es: ['fila', 'asiento'],
} as const;

type EventFacts = Pick<
  VenueEvent,
  | 'id'
  | 'status'
  | 'endsAt'
  | 'venueId'
  | 'zones'
  | 'holds'
  | 'ticketsEach'
  | 'resaleLimit'
>;

/** What this market says about its events and halls, also what was changed today. */
export class Hall {
  constructor(private readonly demo: DemoMarket) {}

  event(id: string): EventFacts | undefined {
    return (
      this.demo.opened<VenueEvent>('venue-event')?.get(id) ??
      this.demo.world.venues.events.find((one) => one.id === id)
    );
  }

  /** An event and the hall it is in. Nothing is sold as long as one of them is unknown. */
  open(
    eventId: string,
  ): { readonly event: EventFacts; readonly plan: HallPlan } | undefined {
    const event = this.event(eventId);
    const plan = event && this.planOf(event.venueId);
    return plan && { event, plan };
  }

  /** Why it can't be opened. */
  missing(eventId: string): NotFound {
    const event = this.event(eventId);
    return new NotFound({
      message: event
        ? `There is no hall ${event.venueId}`
        : `There is no event ${eventId}`,
    });
  }

  isPlace(eventId: string, placeId: string): boolean {
    return this.placeIn(eventId, placeId) !== undefined;
  }

  /** The way it is written on the ticket, in the language of the market. */
  nameOfPlace(eventId: string, placeId: string): string {
    const name = this.placeIn(eventId, placeId);
    if (!name) return placeId;
    const { part, row, seat } = name;
    const [rowWord, seatWord] = WORDS[this.demo.world.language];
    return [
      part,
      ...(row ? [`${rowWord} ${row}`] : []),
      ...(seat ? [`${seatWord} ${seat}`] : []),
    ].join(', ');
  }

  zoneOf(eventId: string, placeId: string) {
    const event = this.event(eventId);
    return event && zoneAt(event, placeId);
  }

  private placeIn(eventId: string, placeId: string) {
    const plan = this.open(eventId)?.plan;
    return plan && placeName(plan, placeId);
  }

  private planOf(venueId: string): HallPlan | undefined {
    const known = this.demo
      .opened<{ id: string; plan: HallPlan }>('venue')
      ?.get(venueId);
    return (
      known?.plan ??
      this.demo.world.venues.venues.find(({ id }) => id === venueId)?.plan
    );
  }
}
