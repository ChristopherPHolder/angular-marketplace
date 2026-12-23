import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemCard } from '@marketplace/entities/item/ui';
import { ReasonsStore } from '@marketplace/returns-center/reasons/data-access';
import {
  ProductHotspotsOptions,
  readProductHotspotsOptions,
} from '../product-hotspots-options';

/** Items with the most to fix. */
@Component({
  selector: 'returns-center-product-hotspots-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './product-hotspots-widget.html',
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
export class ProductHotspotsWidget {
  private readonly widget = injectWidget<ProductHotspotsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReasonsStore);
  protected readonly options = readProductHotspotsOptions(this.widget.options);
  protected readonly items = this.store.items(() => ({
    sort: 'completeness',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}
