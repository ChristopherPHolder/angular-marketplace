import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierRow } from '@marketplace/entities/supplier/ui';
import { SupplierFootprintStore } from '@marketplace/sustainability/supplier-footprint/data-access';
import {
  HighestImpactOptions,
  readHighestImpactOptions,
} from '../highest-impact-options';

/** Suppliers with the longest ways to us. */
@Component({
  selector: 'sustainability-highest-impact-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SupplierRow,
    TextPipe,
  ],
  templateUrl: './highest-impact-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((suppliers.hasValue() && !suppliers.value().items.length))`,
  },
})
export class HighestImpactWidget {
  private readonly widget = injectWidget<HighestImpactOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SupplierFootprintStore);
  protected readonly options = readHighestImpactOptions(this.widget.options);
  protected readonly suppliers = this.store.suppliers(() => ({
    sort: '-deliveryDays',
    pageSize: this.options.count,
  }));
}
