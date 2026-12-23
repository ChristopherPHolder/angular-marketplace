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
import { AssetLoader } from '@marketplace/entities/asset/data-access';
import { Asset } from '@marketplace/entities/asset/model';
import {
  PlanLoader,
  PlanRepository,
} from '@marketplace/entities/plan/data-access';
import {
  Plan,
  PlanDraft,
  PlanStatus,
  nextPlanStatuses,
} from '@marketplace/entities/plan/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PlanStatus>[] = [
  { value: 'offered', label: 'Offer it' },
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

/** Service before things break. */
@Service()
export class PreventiveStore {
  private readonly plansLoader = inject(PlanLoader);
  private readonly assetsLoader = inject(AssetLoader);
  private readonly repository = inject(PlanRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Plans, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Plan> | undefined> {
    const found = this.plansLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Plan | undefined> {
    return this.plansLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(chosenPlan: Plan): readonly NextStep<PlanStatus>[] {
    const next = nextPlanStatuses(chosenPlan);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(chosenPlan: Plan, status: PlanStatus): Promise<Plan> {
    const moved = await this.repository.change(chosenPlan.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: PlanDraft): Promise<Plan> {
    const chosenPlan = await this.repository.create(draft);
    this.refresh();
    return chosenPlan;
  }

  async change(id: string, changes: Partial<PlanDraft>): Promise<Plan> {
    const chosenPlan = await this.repository.change(id, changes);
    this.refresh();
    return chosenPlan;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  assets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Asset> | undefined> {
    return this.assetsLoader.list(request);
  }

  asset(id: () => string | undefined): ResourceRef<Asset | undefined> {
    return this.assetsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `skip-a-service`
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
        kind: `facilities/preventive/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
