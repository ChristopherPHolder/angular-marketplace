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
  BANK_TRANSACTION_METHOD_OPTIONS,
  BankTransaction,
} from '@marketplace/entities/bank-transaction/model';
import {
  BankTransactionLabel,
  BankTransactionTitlePipe,
} from '@marketplace/entities/bank-transaction/ui';
import { ProviderTransactionsPageItem } from '../provider-transactions-page-item/provider-transactions-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'commissions-provider-transactions-page-table',
  imports: [
    BankTransactionLabel,
    BankTransactionTitlePipe,
    Checkbox,
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    ProviderTransactionsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './provider-transactions-page-table.html',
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
export class ProviderTransactionsPageTable {
  readonly items = input.required<readonly BankTransaction[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly methodOptions = BANK_TRANSACTION_METHOD_OPTIONS;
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
