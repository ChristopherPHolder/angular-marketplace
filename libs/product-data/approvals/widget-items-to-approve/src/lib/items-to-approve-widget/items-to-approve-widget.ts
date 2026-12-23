import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemRow } from '@marketplace/entities/item/ui';
import { ApprovalsStore } from '@marketplace/product-data/approvals/data-access';
import {
  ItemsToApproveOptions,
  readItemsToApproveOptions,
} from '../items-to-approve-options';

/** Items that wait for somebody to look them over. */
@Component({
  selector: 'product-data-items-to-approve-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './items-to-approve-widget.html',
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
export class ItemsToApproveWidget {
  private readonly widget = injectWidget<ItemsToApproveOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ApprovalsStore);
  protected readonly options = readItemsToApproveOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}
