import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { SeasonsStore } from '@marketplace/product/seasons/data-access';
import { DueDatesOptions, readDueDatesOptions } from '../due-dates-options';
import { DueDatesRecord } from '../due-dates-record';

/** What has to be done by which day. */
@Component({
  selector: 'product-due-dates-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    Timeline,
    TimelineItem,
  ],
  templateUrl: './due-dates-widget.html',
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
    p {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 4);
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !rows().length))`,
  },
})
export class DueDatesWidget {
  private readonly widget = injectWidget<DueDatesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SeasonsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readDueDatesOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([day = '', what = '', note = '']): DueDatesRecord => ({
            day,
            what,
            note,
          }),
        )
      : [],
  );
}
