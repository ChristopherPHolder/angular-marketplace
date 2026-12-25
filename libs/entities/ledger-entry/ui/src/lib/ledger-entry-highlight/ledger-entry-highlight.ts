import { Component, computed, input } from '@angular/core';

import {
  LedgerEntry,
  signedAmount,
} from '@marketplace/entities/ledger-entry/model';

/** What people look for in an entry. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-ledger-entry-highlight',

  templateUrl: './ledger-entry-highlight.html',
})
export class LedgerEntryHighlight {
  readonly ledgerEntry = input.required<LedgerEntry>();

  protected readonly signed = computed(() => signedAmount(this.ledgerEntry()));
}
