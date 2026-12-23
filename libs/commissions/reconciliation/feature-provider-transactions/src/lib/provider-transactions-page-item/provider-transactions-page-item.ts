import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { BankTransaction } from '@marketplace/entities/bank-transaction/model';
import { BankTransactionTitlePipe } from '@marketplace/entities/bank-transaction/ui';

/** Tells one of the bank movements from the others. */
@Component({
  selector: 'commissions-provider-transactions-page-item',
  imports: [BankTransactionTitlePipe, Icon, MarketLink],
  template: `<span class="mark"
      ><ds-icon name="credit-card" [size]="20"
    /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'commissions/reconciliation/transaction-match/' + bankTransaction().id
        "
        >{{ bankTransaction() | bankTransactionTitle }}</a
      >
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
    .title {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class ProviderTransactionsPageItem {
  readonly bankTransaction = input.required<BankTransaction>();
}
