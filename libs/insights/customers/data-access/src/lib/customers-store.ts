import { ResourceRef, Service, inject, resource } from '@angular/core';
import { reloadOn, wholeList } from '@marketplace/core/api/util';
import {
  NumberInParts,
  ReportStore,
} from '@marketplace/core/kinds/data-access';
import { DateRange } from '@marketplace/core/reporting/util';
import {
  MetricLoader,
  MetricRepository,
} from '@marketplace/entities/metric/data-access';
import { Metric, MetricDraft } from '@marketplace/entities/metric/model';
import { OrderRepository } from '@marketplace/entities/order/data-access';
import { Customer, customersOf } from '@marketplace/insights/customers/util';

/** The numbers this is about, the most telling one first. */
export const CUSTOMERS_METRICS = [
  { name: 'buyers', label: 'Buyers', unit: 'number' },
  { name: 'repeat-buyers', label: 'Came back', unit: 'number' },
] as const;

/** More orders than this take too long to look through here. The latest count. */
const MOST_ORDERS = 1000;

/** Who buys. */
@Service()
export class CustomersStore extends ReportStore<Metric, MetricDraft> {
  protected readonly domain = 'insights/customers';
  protected readonly loader = inject(MetricLoader);
  protected readonly repository = inject(MetricRepository);
  private readonly orders = inject(OrderRepository);

  /** Everybody who bought something from whoever is signed in. */
  customers(): ResourceRef<readonly Customer[] | undefined> {
    const { market } = this.marketStore.configuration();
    const found = resource({
      id: `customers:${market}`,
      loader: async () =>
        customersOf(
          await wholeList(
            (asked) =>
              this.orders.list({
                ...asked,
                side: 'selling',
                sort: '-placedAt',
              }),
            MOST_ORDERS,
          ),
        ),
    });
    return reloadOn(found, this.notifier.about('order.placed'));
  }

  /** The first number, split by country. */
  parts(range: () => DateRange): NumberInParts {
    return this.reports.breakdown('buyers', 'country', range);
  }
}
