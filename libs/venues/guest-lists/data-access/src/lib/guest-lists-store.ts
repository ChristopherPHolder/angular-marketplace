import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';
import {
  VenueEventLoader,
  VenueEventRepository,
} from '@marketplace/entities/venue-event/data-access';
import {
  VenueEvent,
  VenueEventDraft,
} from '@marketplace/entities/venue-event/model';
import { EventsStore } from '@marketplace/venues/events/data-access';

/** People who come without paying. */
@Service()
export class GuestListsStore {
  private readonly venueEventsLoader = inject(VenueEventLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(VenueEventRepository);
  private readonly events = inject(EventsStore);
  private readonly version = signal(0);

  /** Events, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<VenueEvent> | undefined> {
    const found = this.venueEventsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<VenueEvent | undefined> {
    return this.venueEventsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: VenueEventDraft): Promise<VenueEvent> {
    const venueEvent = await this.repository.create(draft);
    this.refresh();
    return venueEvent;
  }

  async change(
    id: string,
    changes: Partial<VenueEventDraft>,
  ): Promise<VenueEvent> {
    const venueEvent = await this.repository.change(id, changes);
    this.refresh();
    return venueEvent;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }
}
