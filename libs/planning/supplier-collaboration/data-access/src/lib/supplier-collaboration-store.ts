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
  SupplierLoader,
  SupplierRepository,
} from '@marketplace/entities/supplier/data-access';
import {
  Supplier,
  SupplierDraft,
  SupplierStatus,
  nextSupplierStatuses,
} from '@marketplace/entities/supplier/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<SupplierStatus>[] = [
  { value: 'approved', label: 'Approve' },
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

/** Telling suppliers what is coming, and hearing what they can do. */
@Service()
export class SupplierCollaborationStore {
  private readonly suppliersLoader = inject(SupplierLoader);
  private readonly plansLoader = inject(PlanLoader);
  private readonly repository = inject(SupplierRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Suppliers, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Supplier> | undefined> {
    const found = this.suppliersLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Supplier | undefined> {
    return this.suppliersLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'proposed' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(supplier: Supplier): readonly NextStep<SupplierStatus>[] {
    const next = nextSupplierStatuses(supplier);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(supplier: Supplier, status: SupplierStatus): Promise<Supplier> {
    const moved = await this.repository.change(supplier.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: SupplierDraft): Promise<Supplier> {
    const supplier = await this.repository.create(draft);
    this.refresh();
    return supplier;
  }

  async change(id: string, changes: Partial<SupplierDraft>): Promise<Supplier> {
    const supplier = await this.repository.change(id, changes);
    this.refresh();
    return supplier;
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
   * @param what the form, such as `share-a-forecast`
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
        kind: `planning/supplier-collaboration/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
