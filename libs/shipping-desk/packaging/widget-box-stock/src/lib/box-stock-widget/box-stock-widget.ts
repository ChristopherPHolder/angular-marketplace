import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemRow } from '@marketplace/entities/item/ui';
import { PackagingStore } from '@marketplace/shipping-desk/packaging/data-access';
import { BoxStockOptions, readBoxStockOptions } from '../box-stock-options';

/** Packing material and what is left of it. */
@Component({
  selector: 'shipping-desk-box-stock-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './box-stock-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !items.value().items.length))`,
  },
})
export class BoxStockWidget {
  private readonly widget = injectWidget<BoxStockOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PackagingStore);
  protected readonly options = readBoxStockOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({
    sort: 'updatedAt',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}
