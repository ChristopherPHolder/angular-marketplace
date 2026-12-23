import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { BankTransaction } from '@marketplace/entities/bank-transaction/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BankTransactionHighlight } from '../bank-transaction-highlight/bank-transaction-highlight';
import { BankTransactionLabel } from '../bank-transaction-label/bank-transaction-label';
import { BankTransactionTitlePipe } from '../bank-transaction-title-pipe';

/** Bank movement for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-bank-transaction-card',
  imports: [
    BankTransactionHighlight,
    BankTransactionLabel,
    BankTransactionTitlePipe,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './bank-transaction-card.html',
  styleUrl: './bank-transaction-card.scss',
})
export class BankTransactionCard {
  readonly bankTransaction = input.required<BankTransaction>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
