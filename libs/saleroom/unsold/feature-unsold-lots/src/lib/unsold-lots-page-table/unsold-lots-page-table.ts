import { Component, computed, input, model } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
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
import { Lot } from '@marketplace/entities/lot/model';
import { LotLabel, LotTitlePipe } from '@marketplace/entities/lot/ui';
import { UnsoldLotsPageItem } from '../unsold-lots-page-item/unsold-lots-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'saleroom-unsold-lots-page-table',
  imports: [
    Checkbox,
    DatePipe,
    LotLabel,
    LotTitlePipe,
    MoneyPipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    UnsoldLotsPageItem,
  ],
  templateUrl: './unsold-lots-page-table.html',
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
export class UnsoldLotsPageTable {
  readonly items = input.required<readonly Lot[]>();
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
