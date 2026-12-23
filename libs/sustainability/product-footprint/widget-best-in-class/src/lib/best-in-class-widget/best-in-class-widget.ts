import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemCard } from '@marketplace/entities/item/ui';
import { ProductFootprintStore } from '@marketplace/sustainability/product-footprint/data-access';
import {
  BestInClassOptions,
  readBestInClassOptions,
} from '../best-in-class-options';

/** The most complete items. */
@Component({
  selector: 'sustainability-best-in-class-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './best-in-class-widget.html',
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
export class BestInClassWidget {
  private readonly widget = injectWidget<BestInClassOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProductFootprintStore);
  protected readonly options = readBestInClassOptions(this.widget.options);
  protected readonly items = this.store.items(() => ({
    sort: '-completeness',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}
