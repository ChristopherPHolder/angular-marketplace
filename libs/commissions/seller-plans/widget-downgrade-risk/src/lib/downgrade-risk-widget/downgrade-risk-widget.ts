import { Component, inject } from '@angular/core';
import { SellerPlansStore } from '@marketplace/commissions/seller-plans/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SellerCard } from '@marketplace/entities/seller/ui';
import {
  DowngradeRiskOptions,
  readDowngradeRiskOptions,
} from '../downgrade-risk-options';

/** Sellers who have gone quiet and may step down. */
@Component({
  selector: 'commissions-downgrade-risk-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SellerCard,
    TextPipe,
  ],
  templateUrl: './downgrade-risk-widget.html',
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
export class DowngradeRiskWidget {
  private readonly widget = injectWidget<DowngradeRiskOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SellerPlansStore);
  protected readonly options = readDowngradeRiskOptions(this.widget.options);
  protected readonly sellers = this.store.sellers(() => ({
    filters: { status: 'away' },
    pageSize: this.options.count,
  }));
}
