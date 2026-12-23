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
  RequisitionLoader,
  RequisitionRepository,
} from '@marketplace/entities/requisition/data-access';
import {
  Requisition,
  RequisitionDraft,
  RequisitionStatus,
  nextRequisitionStatuses,
} from '@marketplace/entities/requisition/model';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';
import { StockItem } from '@marketplace/entities/stock-item/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<RequisitionStatus>[] = [
  { value: 'approved', label: 'Approve' },
  { value: 'rejected', label: 'Reject', isFinal: true },
  { value: 'ordered', label: 'Mark as ordered' },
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

/** Bulbs, soap and spare parts. */
@Service()
export class SpareSuppliesStore {
  private readonly requisitionsLoader = inject(RequisitionLoader);
  private readonly stockItemsLoader = inject(StockItemLoader);
  private readonly repository = inject(RequisitionRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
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

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  stockItems(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<StockItem> | undefined> {
    return this.stockItemsLoader.list(request);
  }

  stockItem(id: () => string | undefined): ResourceRef<StockItem | undefined> {
    return this.stockItemsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `reorder-supplies`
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
        kind: `facilities/spare-supplies/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
