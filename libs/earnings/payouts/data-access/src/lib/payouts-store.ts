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
import { Notifications } from '@marketplace/core/notifications/util';
import { NextStep } from '@marketplace/core/processes/util';
import { BalanceStore } from '@marketplace/earnings/balance/data-access';
import {
  PayoutLoader,
  PayoutRepository,
} from '@marketplace/entities/payout/data-access';
import {
  Payout,
  PayoutDraft,
  PayoutStatus,
  nextPayoutStatuses,
} from '@marketplace/entities/payout/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PayoutStatus>[] = [
  { value: 'cancelled', label: 'Cancel', isFinal: true },
  { value: 'scheduled', label: 'Schedule again' },
];

/** Money on its way to the bank. */
@Service()
export class PayoutsStore {
  private readonly payoutsLoader = inject(PayoutLoader);
  private readonly repository = inject(PayoutRepository);
  private readonly notifications = inject(Notifications);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly balance = inject(BalanceStore);
  private readonly version = signal(0);

  /** Payouts, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Payout> | undefined> {
    const found = this.payoutsLoader.list(() => {
      const asked = request();
      return asked && { side: 'selling', ...asked };
    });
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('payout.sent')();
    });
  }

  one(id: () => string | undefined): ResourceRef<Payout | undefined> {
    return this.payoutsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'scheduled' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(payout: Payout): readonly NextStep<PayoutStatus>[] {
    const next = nextPayoutStatuses(payout);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(payout: Payout, status: PayoutStatus): Promise<Payout> {
    const moved = await this.repository.change(payout.id, { status });
    this.refresh();
    return moved;
  }

  async schedule(draft: PayoutDraft): Promise<Payout> {
    const payout = await this.repository.create(draft);
    this.refresh();
    return payout;
  }

  async change(id: string, changes: Partial<PayoutDraft>): Promise<Payout> {
    const payout = await this.repository.change(id, changes);
    this.refresh();
    return payout;
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.balance.refresh();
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
    return `markets/${market}/settings/earnings/payouts/${page}`;
  }
}
