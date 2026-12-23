import { Component, inject } from '@angular/core';
import { CustomerPricesStore } from '@marketplace/contract-pricing/customer-prices/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PriceListRow } from '@marketplace/entities/price-list/ui';
import {
  BelowFloorOptions,
  readBelowFloorOptions,
} from '../below-floor-options';

/** The lists that give away the most. */
@Component({
  selector: 'contract-pricing-below-floor-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PriceListRow,
    TextPipe,
  ],
  templateUrl: './below-floor-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((priceLists.hasValue() && !priceLists.value().items.length))`,
  },
})
export class BelowFloorWidget {
  private readonly widget = injectWidget<BelowFloorOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CustomerPricesStore);
  protected readonly options = readBelowFloorOptions(this.widget.options);
  protected readonly priceLists = this.store.list(() => ({
    sort: '-discount',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
