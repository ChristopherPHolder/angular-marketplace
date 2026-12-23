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
import { ItemLoader } from '@marketplace/entities/item/data-access';
import { Item } from '@marketplace/entities/item/model';
import {
  RewardLoader,
  RewardRepository,
} from '@marketplace/entities/reward/data-access';
import {
  Reward,
  RewardDraft,
  RewardStatus,
  nextRewardStatuses,
} from '@marketplace/entities/reward/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<RewardStatus>[] = [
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

/** What points can buy. */
@Service()
export class CatalogOfRewardsStore {
  private readonly rewardsLoader = inject(RewardLoader);
  private readonly itemsLoader = inject(ItemLoader);
  private readonly repository = inject(RewardRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Rewards, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Reward> | undefined> {
    const found = this.rewardsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Reward | undefined> {
    return this.rewardsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(reward: Reward): readonly NextStep<RewardStatus>[] {
    const next = nextRewardStatuses(reward);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(reward: Reward, status: RewardStatus): Promise<Reward> {
    const moved = await this.repository.change(reward.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: RewardDraft): Promise<Reward> {
    const reward = await this.repository.create(draft);
    this.refresh();
    return reward;
  }

  async change(id: string, changes: Partial<RewardDraft>): Promise<Reward> {
    const reward = await this.repository.change(id, changes);
    this.refresh();
    return reward;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  items(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Item> | undefined> {
    return this.itemsLoader.list(request);
  }

  item(id: () => string | undefined): ResourceRef<Item | undefined> {
    return this.itemsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `add-a-reward`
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
        kind: `rewards/catalog-of-rewards/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
