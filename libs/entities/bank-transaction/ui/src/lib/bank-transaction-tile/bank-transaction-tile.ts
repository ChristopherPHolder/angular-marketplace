import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { BankTransaction } from '@marketplace/entities/bank-transaction/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BankTransactionTitlePipe } from '../bank-transaction-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-bank-transaction-tile',
  imports: [BankTransactionTitlePipe, CardLink, Icon, MarketLink, MoneyPipe],
  templateUrl: './bank-transaction-tile.html',
  styleUrl: './bank-transaction-tile.scss',
})
export class BankTransactionTile {
  readonly bankTransaction = input.required<BankTransaction>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
