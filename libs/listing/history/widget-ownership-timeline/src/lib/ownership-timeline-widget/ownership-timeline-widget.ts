import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { HistoryStore } from '@marketplace/listing/history/data-access';
import {
  OwnershipTimelineOptions,
  readOwnershipTimelineOptions,
} from '../ownership-timeline-options';
import { OwnershipTimelineRecord } from '../ownership-timeline-record';
import { OwnershipTimelineTable } from '../ownership-timeline-table/ownership-timeline-table';
import { OwnershipTimelineTimeline } from '../ownership-timeline-timeline/ownership-timeline-timeline';

/** Who had it, and what for. */
@Component({
  selector: 'listing-ownership-timeline-widget',
  imports: [OwnershipTimelineTable, OwnershipTimelineTimeline, WidgetFrame],
  templateUrl: './ownership-timeline-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class OwnershipTimelineWidget {
  private readonly widget = injectWidget<OwnershipTimelineOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HistoryStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'timeline';
  protected readonly options = readOwnershipTimelineOptions(
    this.widget.options,
  );
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([since = '', who = '', why = '']): OwnershipTimelineRecord => ({
            since,
            who,
            why,
          }),
        )
      : [],
  );
}
