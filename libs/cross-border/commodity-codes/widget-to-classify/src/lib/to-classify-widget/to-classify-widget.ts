import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { CommodityCodesStore } from '@marketplace/cross-border/commodity-codes/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemRow } from '@marketplace/entities/item/ui';
import {
  ToClassifyOptions,
  readToClassifyOptions,
} from '../to-classify-options';

/** Items that need a commodity code. */
@Component({
  selector: 'cross-border-to-classify-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './to-classify-widget.html',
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
export class ToClassifyWidget {
  private readonly widget = injectWidget<ToClassifyOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CommodityCodesStore);
  protected readonly options = readToClassifyOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({
    sort: 'updatedAt',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
