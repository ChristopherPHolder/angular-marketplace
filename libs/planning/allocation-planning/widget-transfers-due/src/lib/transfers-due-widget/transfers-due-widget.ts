import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StockItemRow } from '@marketplace/entities/stock-item/ui';
import { AllocationPlanningStore } from '@marketplace/planning/allocation-planning/data-access';
import {
  TransfersDueOptions,
  readTransfersDueOptions,
} from '../transfers-due-options';

/** Stock held for checking before it moves. */
@Component({
  selector: 'planning-transfers-due-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    StockItemRow,
    TextPipe,
  ],
  templateUrl: './transfers-due-widget.html',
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
export class TransfersDueWidget {
  private readonly widget = injectWidget<TransfersDueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AllocationPlanningStore);
  protected readonly options = readTransfersDueOptions(this.widget.options);
  protected readonly stockItems = this.store.list(() => ({
    sort: 'itemName',
    filters: { status: 'checking' },
    pageSize: this.options.count,
  }));
}
