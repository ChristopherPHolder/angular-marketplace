import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StockItemRow } from '@marketplace/entities/stock-item/ui';
import { DispositionStore } from '@marketplace/returns-center/disposition/data-access';
import {
  LotsWaitingOptions,
  readLotsWaitingOptions,
} from '../lots-waiting-options';

/** Returned goods that are still checked. */
@Component({
  selector: 'returns-center-lots-waiting-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, StockItemRow, TextPipe],
  templateUrl: './lots-waiting-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((stockItems.hasValue() && !stockItems.value().items.length))`,
  },
})
export class LotsWaitingWidget {
  private readonly widget = injectWidget<LotsWaitingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DispositionStore);
  protected readonly options = readLotsWaitingOptions(this.widget.options);
  protected readonly stockItems = this.store.list(() => ({
    sort: 'updatedAt',
    filters: { status: 'checking' },
    pageSize: this.options.count,
  }));
}
