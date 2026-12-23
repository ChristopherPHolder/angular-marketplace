import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierCard } from '@marketplace/entities/supplier/ui';
import { VendorsOnProjectsStore } from '@marketplace/projects/vendors-on-projects/data-access';
import {
  VendorRatingOptions,
  readVendorRatingOptions,
} from '../vendor-rating-options';

/** Approved suppliers and how reliable they are. */
@Component({
  selector: 'projects-vendor-rating-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SupplierCard,
    TextPipe,
  ],
  templateUrl: './vendor-rating-widget.html',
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
export class VendorRatingWidget {
  private readonly widget = injectWidget<VendorRatingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VendorsOnProjectsStore);
  protected readonly options = readVendorRatingOptions(this.widget.options);
  protected readonly suppliers = this.store.list(() => ({
    sort: '-onTime',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}
