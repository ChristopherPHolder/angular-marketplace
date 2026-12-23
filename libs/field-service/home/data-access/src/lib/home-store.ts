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
import { TaskLoader } from '@marketplace/entities/task/data-access';
import { Task } from '@marketplace/entities/task/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<BookingStatus>[] = [
  { value: 'confirmed', label: 'Confirm' },
  { value: 'completed', label: 'Mark as done' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
  { value: 'missed', label: 'Mark as missed' },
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

/** Visits to customers, from request to done. */
@Service()
export class HomeStore {
  private readonly bookingsLoader = inject(BookingLoader);
  private readonly tasksLoader = inject(TaskLoader);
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

  tasks(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Task> | undefined> {
    return this.tasksLoader.list(request);
  }

  task(id: () => string | undefined): ResourceRef<Task | undefined> {
    return this.tasksLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `reschedule-visits`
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
        kind: `field-service/home/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
