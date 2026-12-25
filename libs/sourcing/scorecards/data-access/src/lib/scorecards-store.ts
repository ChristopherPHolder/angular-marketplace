import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Supplier, SupplierDraft } from '@marketplace/entities/supplier/model';
import {
  SupplierLoader,
  SupplierRepository,
} from '@marketplace/entities/supplier/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** How well suppliers keep their promises. */
@Service()
export class ScorecardsStore extends KindStore<Supplier, SupplierDraft> {
  protected readonly domain = 'sourcing/scorecards';
  protected readonly loader = inject(SupplierLoader);
  protected readonly repository = inject(SupplierRepository);
  protected override readonly moves = ['approved', 'paused'] as const;
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
