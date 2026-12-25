import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { LedgerAccount } from '@marketplace/entities/ledger-account/model';

/** What people look for in an account in the books. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-ledger-account-highlight',
  imports: [TextPipe],
  templateUrl: './ledger-account-highlight.html',
})
export class LedgerAccountHighlight {
  readonly ledgerAccount = input.required<LedgerAccount>();
}
