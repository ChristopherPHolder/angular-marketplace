import { Component, inject } from '@angular/core';
import { LifecycleStore } from '@marketplace/catalog-ops/lifecycle/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemRow } from '@marketplace/entities/item/ui';
import {
  StockOfRetiringOptions,
  readStockOfRetiringOptions,
} from '../stock-of-retiring-options';

/** Items that are no longer sold. */
@Component({
  selector: 'catalog-ops-stock-of-retiring-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './stock-of-retiring-widget.html',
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
export class StockOfRetiringWidget {
  private readonly widget = injectWidget<StockOfRetiringOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LifecycleStore);
  protected readonly options = readStockOfRetiringOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'retired' },
    pageSize: this.options.count,
  }));
}
