import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemCard } from '@marketplace/entities/item/ui';
import { PreordersStore } from '@marketplace/fulfilment/preorders/data-access';
import {
  AllocationGapOptions,
  readAllocationGapOptions,
} from '../allocation-gap-options';

/** Items without enough set aside. */
@Component({
  selector: 'fulfilment-allocation-gap-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './allocation-gap-widget.html',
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
export class AllocationGapWidget {
  private readonly widget = injectWidget<AllocationGapOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PreordersStore);
  protected readonly options = readAllocationGapOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({
    sort: 'updatedAt',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}
