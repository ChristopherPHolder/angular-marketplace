import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { BankTransaction } from '@marketplace/entities/bank-transaction/model';
import { BankTransactionTitlePipe } from '@marketplace/entities/bank-transaction/ui';

/** Tells one of the bank movements from the others. */
@Component({
  selector: 'finance-bank-transactions-page-item',
  imports: [BankTransactionTitlePipe, Icon],
  template: `<span class="mark"
      ><ds-icon name="credit-card" [size]="20"
    /></span>
    <div>
      <strong>{{ bankTransaction() | bankTransactionTitle }}</strong>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    strong {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class BankTransactionsPageItem {
  readonly bankTransaction = input.required<BankTransaction>();
}
