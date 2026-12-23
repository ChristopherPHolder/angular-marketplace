import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  LEDGER_ACCOUNT_STATUSES,
  LedgerAccount,
  ledgerAccountOption,
} from '@marketplace/entities/ledger-account/model';

/** Where it stands, in a word and a color: in use, locked, closed. */
@Component({
  selector: 'entity-ledger-account-label',
  imports: [Badge, TextPipe],
  templateUrl: './ledger-account-label.html',
  styleUrl: './ledger-account-label.scss',
})
export class LedgerAccountLabel {
  readonly ledgerAccount = input.required<LedgerAccount>();

  protected readonly status = computed(() =>
    ledgerAccountOption(LEDGER_ACCOUNT_STATUSES, this.ledgerAccount().status),
  );
}
