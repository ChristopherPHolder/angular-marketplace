import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import {
  BookingLoader,
  BookingRepository,
} from '@marketplace/entities/booking/data-access';
import { Booking, BookingDraft } from '@marketplace/entities/booking/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** How many are left, and when it is free. */
@Service()
export class AvailabilityStore {
  private readonly bookingsLoader = inject(BookingLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(BookingRepository);
  private readonly version = signal(0);

  /** Bookings, a page at a time. Loads again when something changed here. */
  list(
    request: () => ListRequest = () => ({}),
  ): ResourceRef<Page<Booking> | undefined> {
    return this.bookingsLoader.list(() => {
      this.version();
      return { ...request() };
    });
  }

  one(id: () => string | undefined): ResourceRef<Booking | undefined> {
    return this.bookingsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'requested' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async create(draft: BookingDraft): Promise<Booking> {
    const created = await this.repository.create(draft);
    this.refresh();
    return created;
  }

  async change(id: string, changes: Partial<BookingDraft>): Promise<Booking> {
    const changed = await this.repository.change(id, changes);
    this.refresh();
    return changed;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  listings(
    request: () => ListRequest = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }
}
