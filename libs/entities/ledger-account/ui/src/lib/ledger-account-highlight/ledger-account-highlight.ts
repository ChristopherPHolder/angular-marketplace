import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { LedgerAccount } from '@marketplace/entities/ledger-account/model';

/** What people look for in an account in the books. Every larger view has it in it. */
@Component({
  selector: 'entity-ledger-account-highlight',
  imports: [TextPipe],
  templateUrl: './ledger-account-highlight.html',
  styleUrl: './ledger-account-highlight.scss',
})
export class LedgerAccountHighlight {
  readonly ledgerAccount = input.required<LedgerAccount>();
}
