import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { BookingsStore } from '@marketplace/product/bookings/data-access';
import { TimetableOptions, readTimetableOptions } from '../timetable-options';
import { TimetableRecord } from '../timetable-record';

/** What runs on which day. */
@Component({
  selector: 'product-timetable-widget',
  imports: [NumberPipe, Table, TableContainer, TextPipe, WidgetFrame],
  templateUrl: './timetable-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class TimetableWidget {
  private readonly widget = injectWidget<TimetableOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BookingsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readTimetableOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([day = '', time = '', what = '', places = '']): TimetableRecord => ({
            day,
            time,
            what,
            places: Number(places),
          }),
        )
      : [],
  );
}
