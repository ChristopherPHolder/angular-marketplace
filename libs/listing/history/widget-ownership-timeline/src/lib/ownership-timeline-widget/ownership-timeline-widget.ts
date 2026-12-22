import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { HistoryStore } from '@marketplace/listing/history/data-access';
import { OwnershipTimelineCards } from '../ownership-timeline-cards/ownership-timeline-cards';
import { OwnershipTimelineCompact } from '../ownership-timeline-compact/ownership-timeline-compact';
import { OwnershipTimelineFull } from '../ownership-timeline-full/ownership-timeline-full';
import {
  OwnershipTimelineOptions,
  readOwnershipTimelineOptions,
} from '../ownership-timeline-options';
import { OwnershipTimelineRecord } from '../ownership-timeline-record';
import { OwnershipTimelineSkeleton } from '../ownership-timeline-skeleton/ownership-timeline-skeleton';
import { OwnershipTimelineTable } from '../ownership-timeline-table/ownership-timeline-table';
import { OwnershipTimelineTimeline } from '../ownership-timeline-timeline/ownership-timeline-timeline';

/** Who had it, and what for. */
@Component({
  selector: 'listing-ownership-timeline-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    OwnershipTimelineCards,
    OwnershipTimelineCompact,
    OwnershipTimelineFull,
    OwnershipTimelineSkeleton,
    OwnershipTimelineTable,
    OwnershipTimelineTimeline,
    TextPipe,
  ],
  templateUrl: './ownership-timeline-widget.html',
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
export class OwnershipTimelineWidget {
  private readonly widget = injectWidget<OwnershipTimelineOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HistoryStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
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
