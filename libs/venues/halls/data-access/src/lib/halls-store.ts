import { ResourceRef, Service, inject, signal } from '@angular/core';
import { ListRequest, Page, ShownOnes } from '@marketplace/core/api/util';
import {
  VenueEventLoader,
  VenueEventRepository,
} from '@marketplace/entities/venue-event/data-access';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import {
  VenueLoader,
  VenueRepository,
} from '@marketplace/entities/venue/data-access';
import { Venue, VenueDraft } from '@marketplace/entities/venue/model';
import { HallPlan } from '@marketplace/toolkit/hall-plan';

/** Halls, and what is on in them. */
@Service()
export class HallsStore {
  private readonly loader = inject(VenueLoader);
  private readonly repository = inject(VenueRepository);
  private readonly eventLoader = inject(VenueEventLoader);
  private readonly events = inject(VenueEventRepository);
  private readonly version = signal(0);
  private readonly shown = new ShownOnes<Venue>();

  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Venue> | undefined> {
    return this.loader.list(() => {
      this.version();
      return request();
    });
  }

  one(id: () => string | undefined): ResourceRef<Venue | undefined> {
    return this.shown.add(this.loader.one(id));
  }

  /** What is still to come in a hall, the next one first. */
  eventsIn(
    venueId: () => string | undefined,
  ): ResourceRef<Page<VenueEvent> | undefined> {
    return this.eventLoader.list(() => {
      const id = venueId();
      return id === undefined ? undefined : stillToCome({ venueId: id });
    });
  }

  /** The same for every hall, to show what each has next. */
  upcoming(): ResourceRef<Page<VenueEvent> | undefined> {
    return this.eventLoader.list(() => stillToCome());
  }

  /** Places somebody has a ticket for, or that are held, in everything still to come. */
  async placesInUse(venueId: string): Promise<readonly string[]> {
    const { items } = await this.events.list({
      filters: { venueId, status: 'announced,on-sale,paused' },
      pageSize: 100,
    });
    return [...new Set(items.flatMap(({ unavailable }) => unavailable))];
  }

  create(draft: VenueDraft): Promise<Venue> {
    return this.changed(this.repository.create(draft));
  }

  savePlan(id: string, plan: HallPlan): Promise<Venue> {
    return this.changed(this.repository.change(id, { plan }));
  }

  change(id: string, changes: Partial<VenueDraft>): Promise<Venue> {
    return this.changed(this.repository.change(id, changes));
  }

  private async changed(work: Promise<Venue>): Promise<Venue> {
    const done = await work;
    this.shown.replace(done);
    this.version.update((version) => version + 1);
    return done;
  }
}

function stillToCome(filters: Readonly<Record<string, string>> = {}) {
  return {
    filters: { ...filters, status: 'draft,announced,on-sale,paused' },
    sort: 'startsAt',
    pageSize: 50,
  };
}
