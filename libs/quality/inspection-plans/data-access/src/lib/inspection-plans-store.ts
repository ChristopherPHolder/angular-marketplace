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
import { CategoryLoader } from '@marketplace/entities/category/data-access';
import { Category } from '@marketplace/entities/category/model';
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

/** What to check, and how closely. */
@Service()
export class InspectionPlansStore {
  private readonly plansLoader = inject(PlanLoader);
  private readonly categoriesLoader = inject(CategoryLoader);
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

  categories(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Category> | undefined> {
    return this.categoriesLoader.list(request);
  }

  category(id: () => string | undefined): ResourceRef<Category | undefined> {
    return this.categoriesLoader.one(id);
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
    return `markets/${market}/settings/quality/inspection-plans/${page}`;
  }
}
