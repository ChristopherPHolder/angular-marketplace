import { Component, inject } from '@angular/core';
import { ReservesHoldsStore } from '@marketplace/commissions/reserves-holds/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SellerCard } from '@marketplace/entities/seller/ui';
import {
  NegativeBalancesOptions,
  readNegativeBalancesOptions,
} from '../negative-balances-options';

/** Sellers who owe the market money. */
@Component({
  selector: 'commissions-negative-balances-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SellerCard,
    TextPipe,
  ],
  templateUrl: './negative-balances-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((sellers.hasValue() && !sellers.value().items.length))`,
  },
})
export class NegativeBalancesWidget {
  private readonly widget = injectWidget<NegativeBalancesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReservesHoldsStore);
  protected readonly options = readNegativeBalancesOptions(this.widget.options);
  protected readonly sellers = this.store.sellers(() => ({
    filters: { status: 'blocked' },
    pageSize: this.options.count,
  }));
}
