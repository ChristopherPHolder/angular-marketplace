import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { HistoryStore } from '@marketplace/listing/history/data-access';
import { ServiceRecordsCards } from '../service-records-cards/service-records-cards';
import { ServiceRecordsCompact } from '../service-records-compact/service-records-compact';
import { ServiceRecordsFull } from '../service-records-full/service-records-full';
import {
  ServiceRecordsOptions,
  readServiceRecordsOptions,
} from '../service-records-options';
import { ServiceRecordsRecord } from '../service-records-record';
import { ServiceRecordsSkeleton } from '../service-records-skeleton/service-records-skeleton';
import { ServiceRecordsTable } from '../service-records-table/service-records-table';
import { ServiceRecordsTimeline } from '../service-records-timeline/service-records-timeline';

/** What was looked after, when and by whom. */
@Component({
  selector: 'listing-service-records-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    ServiceRecordsCards,
    ServiceRecordsCompact,
    ServiceRecordsFull,
    ServiceRecordsSkeleton,
    ServiceRecordsTable,
    ServiceRecordsTimeline,
    TextPipe,
  ],
  templateUrl: './service-records-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !rows().length))`,
  },
})
export class ServiceRecordsWidget {
  private readonly widget = injectWidget<ServiceRecordsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HistoryStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readServiceRecordsOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  private readonly market = inject(MarketStore);
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([
            day = '',
            work = '',
            by = '',
            cost = '',
          ]): ServiceRecordsRecord => ({ day, work, by, cost: Number(cost) }),
        )
      : [],
  );
}
