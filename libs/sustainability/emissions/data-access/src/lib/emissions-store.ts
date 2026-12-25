import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** Greenhouse gases, source by source. */
@Service()
export class EmissionsStore extends KindStore<Metric, MetricDraft> {
  protected readonly domain = 'sustainability/emissions';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  readonly shipments = moreOf(ShipmentLoader);
  readonly shipment = oneOf(ShipmentLoader);
}
