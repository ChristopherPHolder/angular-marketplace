import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StockItemRow } from '@marketplace/entities/stock-item/ui';
import { PartsOnVanStore } from '@marketplace/field-service/parts-on-van/data-access';
import { LowOnVanOptions, readLowOnVanOptions } from '../low-on-van-options';

/** Parts that run low. */
@Component({
  selector: 'field-service-low-on-van-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    StockItemRow,
    TextPipe,
  ],
  templateUrl: './low-on-van-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stockItems.hasValue() && !stockItems.value().items.length))`,
  },
})
export class LowOnVanWidget {
  private readonly widget = injectWidget<LowOnVanOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PartsOnVanStore);
  protected readonly options = readLowOnVanOptions(this.widget.options);
  protected readonly stockItems = this.store.list(() => ({
    sort: 'quantity',
    pageSize: this.options.count,
  }));
}
