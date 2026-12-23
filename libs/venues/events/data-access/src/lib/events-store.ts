import { ResourceRef, Service, inject, resource, signal } from '@angular/core';
import {
  ListRequest,
  Page,
  ShownOnes,
  reloadOn,
  wholeList,
} from '@marketplace/core/api/util';
import { TicketRepository } from '@marketplace/entities/ticket/data-access';
import { Ticket } from '@marketplace/entities/ticket/model';
import {
  VenueEventLoader,
  VenueEventRepository,
} from '@marketplace/entities/venue-event/data-access';
import {
  VenueEvent,
  VenueEventDraft,
} from '@marketplace/entities/venue-event/model';
import { VenueLoader } from '@marketplace/entities/venue/data-access';
import { Venue } from '@marketplace/entities/venue/model';
import { addDays } from '@marketplace/toolkit/dates';

/** More than any hall has. */
const EVERY_TICKET = 2000;

/** Events, the halls they are in, and how they sell. */
@Service()
export class EventsStore {
  private readonly loader = inject(VenueEventLoader);
  private readonly repository = inject(VenueEventRepository);
  private readonly venues = inject(VenueLoader);
  private readonly tickets = inject(TicketRepository);
  /** Grows with every change, so lists that are open load again. */
  private readonly version = signal(0);
  private readonly shown = new ShownOnes<VenueEvent>();

  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<VenueEvent> | undefined> {
    return reloadOn(this.loader.list(request), this.version);
  }

  one(id: () => string | undefined): ResourceRef<VenueEvent | undefined> {
    return this.shown.add(this.loader.one(id));
  }

  /** From the first to the last day, both included. */
  between(
    days: () => { readonly from: string; readonly to: string } | undefined,
  ): ResourceRef<Page<VenueEvent> | undefined> {
    return this.list(() => {
      const range = days();
      return (
        range && {
          filters: { startsAt: `${range.from}..${range.to}` },
          sort: 'startsAt',
          pageSize: 100,
        }
      );
    });
  }

  /** Whatever could be in the way in a hall around a day. */
  around(
    place: () => { readonly venueId: string; readonly day: string } | undefined,
  ): ResourceRef<Page<VenueEvent> | undefined> {
    return this.list(() => {
      const { venueId, day } = place() ?? {};
      return venueId && day
        ? {
            filters: {
              venueId,
              startsAt: `${addDays(day, -2)}..${addDays(day, 2)}`,
            },
            sort: 'startsAt',
            pageSize: 100,
          }
        : undefined;
    });
  }

  hall(id: () => string | undefined): ResourceRef<Venue | undefined> {
    return this.venues.one(id);
  }

  /** Those something can take place in. */
  openHalls(): ResourceRef<Page<Venue> | undefined> {
    return this.venues.list(() => ({
      filters: { status: 'open' },
      sort: 'name',
      pageSize: 100,
    }));
  }

  ticketsOf(
    eventId: () => string | undefined,
  ): ResourceRef<readonly Ticket[] | undefined> {
    return resource({
      params: eventId,
      loader: ({ params: eventId }) =>
        wholeList(
          (page) =>
            this.tickets.list({
              ...page,
              filters: { eventId },
              sort: 'bookedAt',
            }),
          EVERY_TICKET,
        ),
    });
  }

  create(draft: VenueEventDraft): Promise<VenueEvent> {
    return this.changed(this.repository.create(draft));
  }

  change(id: string, changes: Partial<VenueEventDraft>): Promise<VenueEvent> {
    return this.changed(this.repository.change(id, changes));
  }

  private async changed(work: Promise<VenueEvent>): Promise<VenueEvent> {
    const done = await work;
    this.shown.replace(done);
    this.version.update((version) => version + 1);
    return done;
  }
}
