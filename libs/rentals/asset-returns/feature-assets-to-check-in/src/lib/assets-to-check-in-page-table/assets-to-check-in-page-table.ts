import { Component, computed, input, model } from '@angular/core';
import {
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
import { Rental } from '@marketplace/entities/rental/model';
import { RentalLabel, RentalTitlePipe } from '@marketplace/entities/rental/ui';
import { AssetsToCheckInPageItem } from '../assets-to-check-in-page-item/assets-to-check-in-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'rentals-assets-to-check-in-page-table',
  imports: [
    AssetsToCheckInPageItem,
    Checkbox,
    DatePipe,
    MoneyPipe,
    RentalLabel,
    RentalTitlePipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './assets-to-check-in-page-table.html',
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
export class AssetsToCheckInPageTable {
  readonly items = input.required<readonly Rental[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');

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
