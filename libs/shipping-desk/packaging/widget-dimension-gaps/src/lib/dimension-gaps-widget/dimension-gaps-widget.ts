import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ItemRow } from '@marketplace/entities/item/ui';
import { PackagingStore } from '@marketplace/shipping-desk/packaging/data-access';
import {
  DimensionGapsOptions,
  readDimensionGapsOptions,
} from '../dimension-gaps-options';

/** Items that need to be measured. */
@Component({
  selector: 'shipping-desk-dimension-gaps-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    ItemRow,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './dimension-gaps-widget.html',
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
export class DimensionGapsWidget {
  private readonly widget = injectWidget<DimensionGapsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PackagingStore);
  protected readonly options = readDimensionGapsOptions(this.widget.options);
  protected readonly items = this.store.list(() => ({
    sort: 'completeness',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
