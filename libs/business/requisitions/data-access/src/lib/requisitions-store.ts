import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CostCentersStore } from '@marketplace/business/cost-centers/data-access';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import { NextStep } from '@marketplace/core/processes/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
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
  { value: 'cancelled', label: 'Cancel', isFinal: true },
];

/** Asking to buy something. */
@Service()
export class RequisitionsStore {
  private readonly requisitionsLoader = inject(RequisitionLoader);
  private readonly listingsLoader = inject(ListingLoader);
  private readonly repository = inject(RequisitionRepository);
  private readonly notifications = inject(Notifications);
  private readonly costCenters = inject(CostCentersStore);
  private readonly version = signal(0);

  /** Requisitions, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Requisition> | undefined> {
    const found = this.requisitionsLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('requisition.approved')();
    });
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
    this.costCenters.refresh();
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }
}
