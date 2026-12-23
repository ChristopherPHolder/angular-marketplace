import { Component, computed, input, model } from '@angular/core';
import {
  ChoicePipe,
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
import {
  LEDGER_ACCOUNT_KIND_OPTIONS,
  LedgerAccount,
} from '@marketplace/entities/ledger-account/model';
import {
  LedgerAccountLabel,
  LedgerAccountTitlePipe,
} from '@marketplace/entities/ledger-account/ui';
import { LedgerAccountsPageItem } from '../ledger-accounts-page-item/ledger-accounts-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'finance-ledger-accounts-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    LedgerAccountLabel,
    LedgerAccountTitlePipe,
    LedgerAccountsPageItem,
    MoneyPipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './ledger-accounts-page-table.html',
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
export class LedgerAccountsPageTable {
  readonly items = input.required<readonly LedgerAccount[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = LEDGER_ACCOUNT_KIND_OPTIONS;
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
