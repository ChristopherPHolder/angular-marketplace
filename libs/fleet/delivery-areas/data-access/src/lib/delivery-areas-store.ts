import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  DeliveryAreaLoader,
  DeliveryAreaRepository,
} from '@marketplace/entities/delivery-area/data-access';
import {
  DeliveryArea,
  DeliveryAreaDraft,
  DeliveryAreaStatus,
  nextDeliveryAreaStatuses,
} from '@marketplace/entities/delivery-area/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<DeliveryAreaStatus>[] = [
  { value: 'paused', label: 'Pause' },
  { value: 'active', label: 'Make active' },
];

/** Where you deliver yourself. */
@Service()
export class DeliveryAreasStore {
  private readonly deliveryAreasLoader = inject(DeliveryAreaLoader);
  private readonly repository = inject(DeliveryAreaRepository);
  private readonly version = signal(0);

  /** Delivery areas, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<DeliveryArea> | undefined> {
    const found = this.deliveryAreasLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<DeliveryArea | undefined> {
    return this.deliveryAreasLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'active' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(deliveryArea: DeliveryArea): readonly NextStep<DeliveryAreaStatus>[] {
    const next = nextDeliveryAreaStatuses(deliveryArea);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    deliveryArea: DeliveryArea,
    status: DeliveryAreaStatus,
  ): Promise<DeliveryArea> {
    const moved = await this.repository.change(deliveryArea.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: DeliveryAreaDraft): Promise<DeliveryArea> {
    const deliveryArea = await this.repository.create(draft);
    this.refresh();
    return deliveryArea;
  }

  async change(
    id: string,
    changes: Partial<DeliveryAreaDraft>,
  ): Promise<DeliveryArea> {
    const deliveryArea = await this.repository.change(id, changes);
    this.refresh();
    return deliveryArea;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
