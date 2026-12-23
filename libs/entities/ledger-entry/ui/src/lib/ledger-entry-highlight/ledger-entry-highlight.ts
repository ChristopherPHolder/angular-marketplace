import { Component, computed, input } from '@angular/core';

import {
  LedgerEntry,
  signedAmount,
} from '@marketplace/entities/ledger-entry/model';

/** What people look for in an entry. Every larger view has it in it. */
@Component({
  selector: 'entity-ledger-entry-highlight',

  templateUrl: './ledger-entry-highlight.html',
  styleUrl: './ledger-entry-highlight.scss',
})
export class LedgerEntryHighlight {
  readonly ledgerEntry = input.required<LedgerEntry>();

  protected readonly signed = computed(() => signedAmount(this.ledgerEntry()));
}
