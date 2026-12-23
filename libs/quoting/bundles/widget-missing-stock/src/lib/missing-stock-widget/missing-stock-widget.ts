import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemRow } from '@marketplace/entities/item/ui';
import { BundlesStore } from '@marketplace/quoting/bundles/data-access';
import {
  MissingStockOptions,
  readMissingStockOptions,
} from '../missing-stock-options';

/** Bundle parts that can not be sold yet. */
@Component({
  selector: 'quoting-missing-stock-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './missing-stock-widget.html',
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
export class MissingStockWidget {
  private readonly widget = injectWidget<MissingStockOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BundlesStore);
  protected readonly options = readMissingStockOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}
