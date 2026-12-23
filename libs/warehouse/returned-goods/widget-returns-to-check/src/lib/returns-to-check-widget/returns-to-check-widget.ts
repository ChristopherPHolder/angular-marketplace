import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ClaimRow } from '@marketplace/entities/claim/ui';
import { ReturnedGoodsStore } from '@marketplace/warehouse/returned-goods/data-access';
import {
  ReturnsToCheckOptions,
  readReturnsToCheckOptions,
} from '../returns-to-check-options';

/** Parcels that came back and wait for a look. */
@Component({
  selector: 'warehouse-returns-to-check-widget',
  imports: [
    Arrangement,
    ClaimRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './returns-to-check-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((claims.hasValue() && !claims.value().items.length))`,
  },
})
export class ReturnsToCheckWidget {
  private readonly widget = injectWidget<ReturnsToCheckOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReturnedGoodsStore);
  protected readonly options = readReturnsToCheckOptions(this.widget.options);
  protected readonly claims = this.store.list(() => ({
    sort: 'openedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
