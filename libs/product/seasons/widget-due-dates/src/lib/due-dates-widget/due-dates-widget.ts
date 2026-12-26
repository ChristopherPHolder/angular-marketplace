import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { SeasonsStore } from '@marketplace/product/seasons/data-access';
import { DueDatesOptions, readDueDatesOptions } from '../due-dates-options';
import { DueDatesRecord } from '../due-dates-record';

/** What has to be done by which day. */
@Component({
  selector: 'product-due-dates-widget',
  imports: [DatePipe, TextPipe, Timeline, TimelineItem, WidgetFrame],
  templateUrl: './due-dates-widget.html',
  styles: `
    :host {
      display: block;
    }
    p {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 4);
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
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
