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
import {
  Booking,
  BookingDraft,
  BookingStatus,
  nextBookingStatuses,
} from '@marketplace/entities/booking/model';
import { AvailabilityStore } from '@marketplace/listing/availability/data-access';

/** What can be done here. Others may do more elsewhere. */
const ALLOWED: readonly BookingStatus[] = [
  'confirmed',
  'declined',
  'cancelled',
];

/** Seeing it before buying it. */
@Service()
export class ViewingsStore {
  private readonly bookingsLoader = inject(BookingLoader);
  private readonly repository = inject(BookingRepository);
  private readonly availability = inject(AvailabilityStore);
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

  /** What can be done with this one now. */
  steps(booking: Booking): readonly BookingStatus[] {
    return nextBookingStatuses(booking).filter((status) =>
      ALLOWED.includes(status),
    );
  }

  async move(booking: Booking, status: BookingStatus): Promise<Booking> {
    const moved = await this.repository.change(booking.id, { status });
    this.refresh();
    return moved;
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

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.availability.refresh();
  }
}
