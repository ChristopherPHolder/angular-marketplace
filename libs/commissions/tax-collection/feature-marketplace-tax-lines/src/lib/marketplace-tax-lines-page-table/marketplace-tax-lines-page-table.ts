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
  LEDGER_ENTRY_SIDE_OPTIONS,
  LedgerEntry,
} from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryLabel,
  LedgerEntryTitlePipe,
} from '@marketplace/entities/ledger-entry/ui';
import { MarketplaceTaxLinesPageItem } from '../marketplace-tax-lines-page-item/marketplace-tax-lines-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'commissions-marketplace-tax-lines-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    LedgerEntryLabel,
    LedgerEntryTitlePipe,
    MarketplaceTaxLinesPageItem,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './marketplace-tax-lines-page-table.html',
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
export class MarketplaceTaxLinesPageTable {
  readonly items = input.required<readonly LedgerEntry[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly sideOptions = LEDGER_ENTRY_SIDE_OPTIONS;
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
