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
import { NotificationLoader } from '@marketplace/entities/notification/data-access';
import { Notification } from '@marketplace/entities/notification/model';
import {
  RentalLoader,
  RentalRepository,
} from '@marketplace/entities/rental/data-access';
import {
  Rental,
  RentalDraft,
  RentalStatus,
  nextRentalStatuses,
} from '@marketplace/entities/rental/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<RentalStatus>[] = [
  { value: 'returned', label: 'Send it back' },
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

/** Rentals that should be back and are not. */
@Service()
export class LateReturnsStore {
  private readonly rentalsLoader = inject(RentalLoader);
  private readonly notificationsLoader = inject(NotificationLoader);
  private readonly repository = inject(RentalRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Rentals, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Rental> | undefined> {
    const found = this.rentalsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Rental | undefined> {
    return this.rentalsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'reserved' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(rental: Rental): readonly NextStep<RentalStatus>[] {
    const next = nextRentalStatuses(rental);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(rental: Rental, status: RentalStatus): Promise<Rental> {
    const moved = await this.repository.change(rental.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: RentalDraft): Promise<Rental> {
    const rental = await this.repository.create(draft);
    this.refresh();
    return rental;
  }

  async change(id: string, changes: Partial<RentalDraft>): Promise<Rental> {
    const rental = await this.repository.change(id, changes);
    this.refresh();
    return rental;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  notifications(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Notification> | undefined> {
    return this.notificationsLoader.list(request);
  }

  notification(
    id: () => string | undefined,
  ): ResourceRef<Notification | undefined> {
    return this.notificationsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `send-a-late-reminder`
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
        kind: `rentals/late-returns/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
