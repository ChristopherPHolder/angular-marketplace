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
import { Cover } from '@marketplace/entities/cover/model';
import { CoverLabel, CoverTitlePipe } from '@marketplace/entities/cover/ui';
import { PoliciesSoldPageItem } from '../policies-sold-page-item/policies-sold-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'insurance-policies-sold-page-table',
  imports: [
    Checkbox,
    CoverLabel,
    CoverTitlePipe,
    DatePipe,
    MoneyPipe,
    PoliciesSoldPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './policies-sold-page-table.html',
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
export class PoliciesSoldPageTable {
  readonly items = input.required<readonly Cover[]>();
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
