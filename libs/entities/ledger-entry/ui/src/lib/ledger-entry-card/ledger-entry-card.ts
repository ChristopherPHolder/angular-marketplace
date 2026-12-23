import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LedgerEntryHighlight } from '../ledger-entry-highlight/ledger-entry-highlight';
import { LedgerEntryLabel } from '../ledger-entry-label/ledger-entry-label';
import { LedgerEntryTitlePipe } from '../ledger-entry-title-pipe';

/** Entry for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-ledger-entry-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    LedgerEntryHighlight,
    LedgerEntryLabel,
    LedgerEntryTitlePipe,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './ledger-entry-card.html',
  styleUrl: './ledger-entry-card.scss',
})
export class LedgerEntryCard {
  readonly ledgerEntry = input.required<LedgerEntry>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
