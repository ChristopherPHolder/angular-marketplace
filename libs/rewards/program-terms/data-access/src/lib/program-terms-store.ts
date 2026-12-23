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
  PolicyLoader,
  PolicyRepository,
} from '@marketplace/entities/policy/data-access';
import {
  Policy,
  PolicyDraft,
  PolicyStatus,
  nextPolicyStatuses,
} from '@marketplace/entities/policy/model';
import { RewardLoader } from '@marketplace/entities/reward/data-access';
import { Reward } from '@marketplace/entities/reward/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PolicyStatus>[] = [
  { value: 'retired', label: 'Retire' },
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

/** The rules of the programme, in words members accept. */
@Service()
export class ProgramTermsStore {
  private readonly policiesLoader = inject(PolicyLoader);
  private readonly rewardsLoader = inject(RewardLoader);
  private readonly repository = inject(PolicyRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Policies, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Policy> | undefined> {
    const found = this.policiesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Policy | undefined> {
    return this.policiesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(policy: Policy): readonly NextStep<PolicyStatus>[] {
    const next = nextPolicyStatuses(policy);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(policy: Policy, status: PolicyStatus): Promise<Policy> {
    const moved = await this.repository.change(policy.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: PolicyDraft): Promise<Policy> {
    const policy = await this.repository.create(draft);
    this.refresh();
    return policy;
  }

  async change(id: string, changes: Partial<PolicyDraft>): Promise<Policy> {
    const policy = await this.repository.change(id, changes);
    this.refresh();
    return policy;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  rewards(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Reward> | undefined> {
    return this.rewardsLoader.list(request);
  }

  reward(id: () => string | undefined): ResourceRef<Reward | undefined> {
    return this.rewardsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `publish-new-terms`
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
        kind: `rewards/program-terms/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
