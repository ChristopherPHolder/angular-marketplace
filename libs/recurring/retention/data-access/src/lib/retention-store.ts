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
import { SegmentLoader } from '@marketplace/entities/segment/data-access';
import { Segment } from '@marketplace/entities/segment/model';
import {
  SubscriptionLoader,
  SubscriptionRepository,
} from '@marketplace/entities/subscription/data-access';
import {
  Subscription,
  SubscriptionDraft,
  SubscriptionStatus,
  nextSubscriptionStatuses,
} from '@marketplace/entities/subscription/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<SubscriptionStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
  { value: 'paused', label: 'Pause' },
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

/** Keeping those who want to leave. */
@Service()
export class RetentionStore {
  private readonly subscriptionsLoader = inject(SubscriptionLoader);
  private readonly segmentsLoader = inject(SegmentLoader);
  private readonly repository = inject(SubscriptionRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Subscriptions, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Subscription> | undefined> {
    const found = this.subscriptionsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Subscription | undefined> {
    return this.subscriptionsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'trial' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(subscription: Subscription): readonly NextStep<SubscriptionStatus>[] {
    const next = nextSubscriptionStatuses(subscription);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    subscription: Subscription,
    status: SubscriptionStatus,
  ): Promise<Subscription> {
    const moved = await this.repository.change(subscription.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: SubscriptionDraft): Promise<Subscription> {
    const subscription = await this.repository.create(draft);
    this.refresh();
    return subscription;
  }

  async change(
    id: string,
    changes: Partial<SubscriptionDraft>,
  ): Promise<Subscription> {
    const subscription = await this.repository.change(id, changes);
    this.refresh();
    return subscription;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  segments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Segment> | undefined> {
    return this.segmentsLoader.list(request);
  }

  segment(id: () => string | undefined): ResourceRef<Segment | undefined> {
    return this.segmentsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `build-a-save-offer`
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
        kind: `recurring/retention/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
