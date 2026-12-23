import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemCard } from '@marketplace/entities/item/ui';
import { NewProductsStore } from '@marketplace/planning/new-products/data-access';
import {
  LaunchesAheadOptions,
  readLaunchesAheadOptions,
} from '../launches-ahead-options';

/** New items that are still being prepared. */
@Component({
  selector: 'planning-launches-ahead-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './launches-ahead-widget.html',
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
export class LaunchesAheadWidget {
  private readonly widget = injectWidget<LaunchesAheadOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(NewProductsStore);
  protected readonly options = readLaunchesAheadOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({
    sort: 'updatedAt',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
