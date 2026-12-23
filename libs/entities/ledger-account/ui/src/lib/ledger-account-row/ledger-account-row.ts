import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  LEDGER_ACCOUNT_KIND_OPTIONS,
  LedgerAccount,
  ledgerAccountOption,
} from '@marketplace/entities/ledger-account/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LedgerAccountLabel } from '../ledger-account-label/ledger-account-label';
import { LedgerAccountTitlePipe } from '../ledger-account-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-ledger-account-row',
  imports: [
    Badge,
    CardLink,
    Icon,
    LedgerAccountLabel,
    LedgerAccountTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './ledger-account-row.html',
  styleUrl: './ledger-account-row.scss',
})
export class LedgerAccountRow {
  readonly ledgerAccount = input.required<LedgerAccount>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    ledgerAccountOption(LEDGER_ACCOUNT_KIND_OPTIONS, this.ledgerAccount().kind),
  );
}
