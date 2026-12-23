import { Component, computed, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  NOTHING_SELECTED,
  Selection,
  selectionState,
  toggle,
  toggleAll,
} from '@marketplace/core/tables/util';
import { Checkbox } from '@marketplace/design-system/checkbox';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  BOOKING_KIND_OPTIONS,
  Booking,
} from '@marketplace/entities/booking/model';
import {
  BookingLabel,
  BookingTitlePipe,
} from '@marketplace/entities/booking/ui';
import { StoreAppointmentsPageItem } from '../store-appointments-page-item/store-appointments-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'stores-store-appointments-page-table',
  imports: [
    BookingLabel,
    BookingTitlePipe,
    Checkbox,
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    SortHeader,
    SortedBy,
    StoreAppointmentsPageItem,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './store-appointments-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
    ds-checkbox {
      display: inline-flex;
    }
  `,
})
export class StoreAppointmentsPageTable {
  readonly items = input.required<readonly Booking[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = BOOKING_KIND_OPTIONS;
  readonly chosen = model<Selection>(NOTHING_SELECTED);

  private readonly ids = computed(() => this.items().map(({ id }) => id));
  protected readonly state = computed(() =>
    selectionState(this.chosen(), this.ids()),
  );

  protected choose(id: string): void {
    this.chosen.update((chosen) => toggle(chosen, id));
  }

  protected chooseAll(): void {
    this.chosen.update((chosen) => toggleAll(chosen, this.ids()));
  }
}
