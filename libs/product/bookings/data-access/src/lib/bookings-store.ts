import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NextStep } from '@marketplace/core/processes/util';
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
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<BookingStatus>[] = [
  { value: 'confirmed', label: 'Confirm' },
  { value: 'declined', label: 'Decline', isFinal: true },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Booking a time or a place. */
@Service()
export class BookingsStore {
  private readonly bookingsLoader = inject(BookingLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(BookingRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Bookings, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Booking> | undefined> {
    const found = this.bookingsLoader.list(request);
    return reloadOn(found, this.version);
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
  steps(booking: Booking): readonly NextStep<BookingStatus>[] {
    const next = nextBookingStatuses(booking);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(booking: Booking, status: BookingStatus): Promise<Booking> {
    const moved = await this.repository.change(booking.id, { status });
    this.refresh();
    return moved;
  }

  async book(draft: BookingDraft): Promise<Booking> {
    const booking = await this.repository.create(draft);
    this.refresh();
    return booking;
  }

  async change(id: string, changes: Partial<BookingDraft>): Promise<Booking> {
    const booking = await this.repository.change(id, changes);
    this.refresh();
    return booking;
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
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `call-back`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `product/bookings/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
