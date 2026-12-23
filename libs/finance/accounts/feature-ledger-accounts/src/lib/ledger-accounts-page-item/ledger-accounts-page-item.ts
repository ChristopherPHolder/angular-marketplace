import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { LedgerAccount } from '@marketplace/entities/ledger-account/model';
import { LedgerAccountTitlePipe } from '@marketplace/entities/ledger-account/ui';

/** Tells one of the accounts in the books from the others. */
@Component({
  selector: 'finance-ledger-accounts-page-item',
  imports: [Icon, LedgerAccountTitlePipe, MarketLink],
  template: `<span class="mark"><ds-icon name="chart" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'finance/accounts/ledger-account/' + ledgerAccount().id
        "
        >{{ ledgerAccount() | ledgerAccountTitle }}</a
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
export class LedgerAccountsPageItem {
  readonly ledgerAccount = input.required<LedgerAccount>();
}
