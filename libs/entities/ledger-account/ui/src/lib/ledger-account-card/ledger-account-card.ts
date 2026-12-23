import { Component, input } from '@angular/core';

import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { LedgerAccount } from '@marketplace/entities/ledger-account/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LedgerAccountHighlight } from '../ledger-account-highlight/ledger-account-highlight';
import { LedgerAccountLabel } from '../ledger-account-label/ledger-account-label';
import { LedgerAccountTitlePipe } from '../ledger-account-title-pipe';

/** Account in the books for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-ledger-account-card',
  imports: [
    Card,
    CardLink,
    Icon,
    LedgerAccountHighlight,
    LedgerAccountLabel,
    LedgerAccountTitlePipe,
    MarketLink,
  ],
  templateUrl: './ledger-account-card.html',
  styleUrl: './ledger-account-card.scss',
})
export class LedgerAccountCard {
  readonly ledgerAccount = input.required<LedgerAccount>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
