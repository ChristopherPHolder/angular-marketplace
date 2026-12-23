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
import { GoalLoader } from '@marketplace/entities/goal/data-access';
import { Goal } from '@marketplace/entities/goal/model';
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
  { value: 'held', label: 'undefined' },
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

/** What sellers earn for results. */
@Service()
export class IncentivesStore {
  private readonly payoutsLoader = inject(PayoutLoader);
  private readonly goalsLoader = inject(GoalLoader);
  private readonly repository = inject(PayoutRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Payouts, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Payout> | undefined> {
    const found = this.payoutsLoader.list(request);
    return reloadOn(found, this.version);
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  goals(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Goal> | undefined> {
    return this.goalsLoader.list(request);
  }

  goal(id: () => string | undefined): ResourceRef<Goal | undefined> {
    return this.goalsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `create-an-incentive-plan`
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
        kind: `quoting/incentives/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
