import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemCard } from '@marketplace/entities/item/ui';
import { CircularStore } from '@marketplace/sustainability/circular/data-access';
import {
  WaitingValuationOptions,
  readWaitingValuationOptions,
} from '../waiting-valuation-options';

/** Items that are still being looked at. */
@Component({
  selector: 'sustainability-waiting-valuation-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './waiting-valuation-widget.html',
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
export class WaitingValuationWidget {
  private readonly widget = injectWidget<WaitingValuationOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CircularStore);
  protected readonly options = readWaitingValuationOptions(this.widget.options);
  protected readonly items = this.store.items(() => ({
    sort: 'name',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}
