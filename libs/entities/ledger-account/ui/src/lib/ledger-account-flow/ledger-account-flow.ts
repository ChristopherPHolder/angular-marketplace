import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  LEDGER_ACCOUNT_STATUSES,
  LedgerAccount,
  nextLedgerAccountStatuses,
} from '@marketplace/entities/ledger-account/model';

/** Every status one account in the books can have, where it is now and what may come next. */
@Component({
  selector: 'entity-ledger-account-flow',
  imports: [TextPipe],
  templateUrl: './ledger-account-flow.html',
  styleUrl: './ledger-account-flow.scss',
})
export class LedgerAccountFlow {
  readonly ledgerAccount = input.required<LedgerAccount>();

  protected readonly looking = linkedSignal(() => this.ledgerAccount().status);
  protected readonly steps = computed(() => {
    const next = nextLedgerAccountStatuses(this.ledgerAccount());
    return LEDGER_ACCOUNT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.ledgerAccount().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextLedgerAccountStatuses({
      ...this.ledgerAccount(),
      status: this.looking(),
    });
    return LEDGER_ACCOUNT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
