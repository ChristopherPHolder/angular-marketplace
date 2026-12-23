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
  LEDGER_ENTRY_SIDE_OPTIONS,
  LedgerEntry,
  ledgerEntryOption,
} from '@marketplace/entities/ledger-entry/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LedgerEntryLabel } from '../ledger-entry-label/ledger-entry-label';
import { LedgerEntryTitlePipe } from '../ledger-entry-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-ledger-entry-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    LedgerEntryLabel,
    LedgerEntryTitlePipe,
    MarketLink,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './ledger-entry-row.html',
  styleUrl: './ledger-entry-row.scss',
})
export class LedgerEntryRow {
  readonly ledgerEntry = input.required<LedgerEntry>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly sideOption = computed(() =>
    ledgerEntryOption(LEDGER_ENTRY_SIDE_OPTIONS, this.ledgerEntry().side),
  );
}
