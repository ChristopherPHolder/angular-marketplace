import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import { RequisitionsStore } from '@marketplace/business/requisitions/data-access';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NextStep } from '@marketplace/core/processes/util';
import { BudgetLoader } from '@marketplace/entities/budget/data-access';
import { Budget } from '@marketplace/entities/budget/model';
import {
  RequisitionLoader,
  RequisitionRepository,
} from '@marketplace/entities/requisition/data-access';
import {
  Requisition,
  RequisitionDraft,
  RequisitionStatus,
  nextRequisitionStatuses,
} from '@marketplace/entities/requisition/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<RequisitionStatus>[] = [
  { value: 'approved', label: 'Approve' },
  { value: 'rejected', label: 'Reject', isFinal: true },
];

/** Saying yes or no to purchases. */
@Service()
export class ApprovalsStore {
  private readonly requisitionsLoader = inject(RequisitionLoader);
  private readonly budgetsLoader = inject(BudgetLoader);
  private readonly repository = inject(RequisitionRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly requisitionsStore = inject(RequisitionsStore);
  private readonly version = signal(0);

  /** Requisitions, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Requisition> | undefined> {
    const found = this.requisitionsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Requisition | undefined> {
    return this.requisitionsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(requisition: Requisition): readonly NextStep<RequisitionStatus>[] {
    const next = nextRequisitionStatuses(requisition);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    requisition: Requisition,
    status: RequisitionStatus,
  ): Promise<Requisition> {
    const moved = await this.repository.change(requisition.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: RequisitionDraft): Promise<Requisition> {
    const requisition = await this.repository.create(draft);
    this.refresh();
    return requisition;
  }

  async change(
    id: string,
    changes: Partial<RequisitionDraft>,
  ): Promise<Requisition> {
    const requisition = await this.repository.change(id, changes);
    this.refresh();
    return requisition;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.requisitionsStore.refresh();
  }

  budgets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Budget> | undefined> {
    return this.budgetsLoader.list(request);
  }

  budget(id: () => string | undefined): ResourceRef<Budget | undefined> {
    return this.budgetsLoader.one(id);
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
    return `markets/${market}/settings/business/approvals/${page}`;
  }
}
