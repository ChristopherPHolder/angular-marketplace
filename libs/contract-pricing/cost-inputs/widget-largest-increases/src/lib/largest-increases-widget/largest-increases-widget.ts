import { Component, inject } from '@angular/core';
import { CostInputsStore } from '@marketplace/contract-pricing/cost-inputs/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierPriceRow } from '@marketplace/entities/supplier-price/ui';
import {
  LargestIncreasesOptions,
  readLargestIncreasesOptions,
} from '../largest-increases-options';

/** New prices that are still to be agreed. */
@Component({
  selector: 'contract-pricing-largest-increases-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SupplierPriceRow,
    TextPipe,
  ],
  templateUrl: './largest-increases-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((supplierPrices.hasValue() && !supplierPrices.value().items.length))`,
  },
})
export class LargestIncreasesWidget {
  private readonly widget = injectWidget<LargestIncreasesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CostInputsStore);
  protected readonly options = readLargestIncreasesOptions(this.widget.options);
  protected readonly supplierPrices = this.store.supplierPrices(() => ({
    sort: '-updatedAt',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
}
