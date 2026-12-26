import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { HistoryStore } from '@marketplace/listing/history/data-access';
import {
  ServiceRecordsOptions,
  readServiceRecordsOptions,
} from '../service-records-options';
import { ServiceRecordsRecord } from '../service-records-record';
import { ServiceRecordsTable } from '../service-records-table/service-records-table';
import { ServiceRecordsTimeline } from '../service-records-timeline/service-records-timeline';

/** What was looked after, when and by whom. */
@Component({
  selector: 'listing-service-records-widget',
  imports: [ServiceRecordsTable, ServiceRecordsTimeline, WidgetFrame],
  templateUrl: './service-records-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class ServiceRecordsWidget {
  private readonly widget = injectWidget<ServiceRecordsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HistoryStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'timeline';
  protected readonly options = readServiceRecordsOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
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
