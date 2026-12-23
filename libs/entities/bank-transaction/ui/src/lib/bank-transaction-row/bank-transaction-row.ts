import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  BANK_TRANSACTION_METHOD_OPTIONS,
  BankTransaction,
  bankTransactionOption,
} from '@marketplace/entities/bank-transaction/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BankTransactionLabel } from '../bank-transaction-label/bank-transaction-label';
import { BankTransactionTitlePipe } from '../bank-transaction-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-bank-transaction-row',
  imports: [
    Badge,
    BankTransactionLabel,
    BankTransactionTitlePipe,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './bank-transaction-row.html',
  styleUrl: './bank-transaction-row.scss',
})
export class BankTransactionRow {
  readonly bankTransaction = input.required<BankTransaction>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly methodOption = computed(() =>
    bankTransactionOption(
      BANK_TRANSACTION_METHOD_OPTIONS,
      this.bankTransaction().method,
    ),
  );
}
