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
  SupplierPriceLoader,
  SupplierPriceRepository,
} from '@marketplace/entities/supplier-price/data-access';
import {
  SupplierPrice,
  SupplierPriceDraft,
  SupplierPriceStatus,
  nextSupplierPriceStatuses,
} from '@marketplace/entities/supplier-price/model';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';
import { Supplier } from '@marketplace/entities/supplier/model';
import { SuppliersStore } from '@marketplace/purchasing/suppliers/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<SupplierPriceStatus>[] = [
  { value: 'agreed', label: 'Agree' },
  { value: 'ended', label: 'End it', isFinal: true },
];

/** What suppliers ask. */
@Service()
export class SupplierPricesStore {
  private readonly supplierPricesLoader = inject(SupplierPriceLoader);
  private readonly suppliersLoader = inject(SupplierLoader);
  private readonly repository = inject(SupplierPriceRepository);
  private readonly suppliersStore = inject(SuppliersStore);
  private readonly version = signal(0);

  /** Supplier prices, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<SupplierPrice> | undefined> {
    const found = this.supplierPricesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<SupplierPrice | undefined> {
    return this.supplierPricesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'asked' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(
    supplierPrice: SupplierPrice,
  ): readonly NextStep<SupplierPriceStatus>[] {
    const next = nextSupplierPriceStatuses(supplierPrice);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    supplierPrice: SupplierPrice,
    status: SupplierPriceStatus,
  ): Promise<SupplierPrice> {
    const moved = await this.repository.change(supplierPrice.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: SupplierPriceDraft): Promise<SupplierPrice> {
    const supplierPrice = await this.repository.create(draft);
    this.refresh();
    return supplierPrice;
  }

  async change(
    id: string,
    changes: Partial<SupplierPriceDraft>,
  ): Promise<SupplierPrice> {
    const supplierPrice = await this.repository.change(id, changes);
    this.refresh();
    return supplierPrice;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.suppliersStore.refresh();
  }

  suppliers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Supplier> | undefined> {
    return this.suppliersLoader.list(request);
  }

  supplier(id: () => string | undefined): ResourceRef<Supplier | undefined> {
    return this.suppliersLoader.one(id);
  }
}
