import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  LEDGER_ENTRY_STATUSES,
  LedgerEntry,
  nextLedgerEntryStatuses,
} from '@marketplace/entities/ledger-entry/model';

/** Every status one entry can have, where it is now and what may come next. */
@Component({
  selector: 'entity-ledger-entry-flow',
  imports: [TextPipe],
  templateUrl: './ledger-entry-flow.html',
  styleUrl: './ledger-entry-flow.scss',
})
export class LedgerEntryFlow {
  readonly ledgerEntry = input.required<LedgerEntry>();

  protected readonly looking = linkedSignal(() => this.ledgerEntry().status);
  protected readonly steps = computed(() => {
    const next = nextLedgerEntryStatuses(this.ledgerEntry());
    return LEDGER_ENTRY_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.ledgerEntry().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextLedgerEntryStatuses({
      ...this.ledgerEntry(),
      status: this.looking(),
    });
    return LEDGER_ENTRY_STATUSES.filter(({ value }) => next.includes(value));
  });
}
