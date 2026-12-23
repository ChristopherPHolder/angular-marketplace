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
import { PlanLoader } from '@marketplace/entities/plan/data-access';
import { Plan } from '@marketplace/entities/plan/model';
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
  { value: 'paused', label: 'Pause' },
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

/** Everything customers pay for again and again. */
@Service()
export class HomeStore {
  private readonly subscriptionsLoader = inject(SubscriptionLoader);
  private readonly plansLoader = inject(PlanLoader);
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

  plans(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Plan> | undefined> {
    return this.plansLoader.list(request);
  }

  chosenPlan(id: () => string | undefined): ResourceRef<Plan | undefined> {
    return this.plansLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `change-a-subscription-in-bulk`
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
        kind: `recurring/home/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
