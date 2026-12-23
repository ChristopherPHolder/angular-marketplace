import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StockMovementRow } from '@marketplace/entities/stock-movement/ui';
import { BatchTracingStore } from '@marketplace/quality/batch-tracing/data-access';
import {
  ExpiringBatchesOptions,
  readExpiringBatchesOptions,
} from '../expiring-batches-options';

/** Movements that are still to happen. */
@Component({
  selector: 'quality-expiring-batches-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    StockMovementRow,
    TextPipe,
  ],
  templateUrl: './expiring-batches-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stockMovements.hasValue() && !stockMovements.value().items.length))`,
  },
})
export class ExpiringBatchesWidget {
  private readonly widget = injectWidget<ExpiringBatchesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BatchTracingStore);
  protected readonly options = readExpiringBatchesOptions(this.widget.options);
  protected readonly stockMovements = this.store.list(() => ({
    sort: 'movedAt',
    filters: { status: 'planned' },
    pageSize: this.options.count,
  }));
}
