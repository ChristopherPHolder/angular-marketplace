import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierCard } from '@marketplace/entities/supplier/ui';
import { VendorReturnsStore } from '@marketplace/returns-center/vendor-returns/data-access';
import {
  VendorDisputesOptions,
  readVendorDisputesOptions,
} from '../vendor-disputes-options';

/** Suppliers that are paused over a dispute. */
@Component({
  selector: 'returns-center-vendor-disputes-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SupplierCard,
    TextPipe,
  ],
  templateUrl: './vendor-disputes-widget.html',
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
export class VendorDisputesWidget {
  private readonly widget = injectWidget<VendorDisputesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VendorReturnsStore);
  protected readonly options = readVendorDisputesOptions(this.widget.options);
  protected readonly suppliers = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'paused' },
    pageSize: this.options.count,
  }));
}
