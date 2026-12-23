import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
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
  SubscriptionLoader,
  SubscriptionRepository,
} from '@marketplace/entities/subscription/data-access';
import {
  Subscription,
  SubscriptionDraft,
  SubscriptionStatus,
  nextSubscriptionStatuses,
} from '@marketplace/entities/subscription/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<SubscriptionStatus>[] = [
  { value: 'active', label: 'Make active' },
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

/** Trying before paying. */
@Service()
export class TrialsStore {
  private readonly subscriptionsLoader = inject(SubscriptionLoader);
  private readonly usersLoader = inject(UserLoader);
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

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `extend-a-trial`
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
        kind: `recurring/trials/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/recurring/trials/${page}`;
  }
}
