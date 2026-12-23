import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { ItemLoader } from '@marketplace/entities/item/data-access';
import { Item } from '@marketplace/entities/item/model';
import { MetricLoader } from '@marketplace/entities/metric/data-access';
import { Metric } from '@marketplace/entities/metric/model';

/** Finds what the reasons of a page show. */
@Service()
export class ReasonsStore {
  private readonly metricsLoader = inject(MetricLoader);
  private readonly itemsLoader = inject(ItemLoader);

  metrics(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Metric> | undefined> {
    return this.metricsLoader.list(request);
  }

  metric(id: () => string | undefined): ResourceRef<Metric | undefined> {
    return this.metricsLoader.one(id);
  }

  items(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Item> | undefined> {
    return this.itemsLoader.list(request);
  }

  item(id: () => string | undefined): ResourceRef<Item | undefined> {
    return this.itemsLoader.one(id);
  }
}
