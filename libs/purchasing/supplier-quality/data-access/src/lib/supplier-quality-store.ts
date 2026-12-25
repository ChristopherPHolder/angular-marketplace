import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { SuppliersStore } from '@marketplace/purchasing/suppliers/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** How good suppliers are. */
@Service()
export class SupplierQualityStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'purchasing/supplier-quality';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  protected override readonly leavesTracesIn = [inject(SuppliersStore)];
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}
