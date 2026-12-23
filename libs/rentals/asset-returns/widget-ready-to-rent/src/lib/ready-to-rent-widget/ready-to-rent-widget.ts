import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AssetCard } from '@marketplace/entities/asset/ui';
import { AssetReturnsStore } from '@marketplace/rentals/asset-returns/data-access';
import {
  ReadyToRentOptions,
  readReadyToRentOptions,
} from '../ready-to-rent-options';

/** Assets that can go out again right away. */
@Component({
  selector: 'rentals-ready-to-rent-widget',
  imports: [
    Arrangement,
    AssetCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './ready-to-rent-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((assets.hasValue() && !assets.value().items.length))`,
  },
})
export class ReadyToRentWidget {
  private readonly widget = injectWidget<ReadyToRentOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AssetReturnsStore);
  protected readonly options = readReadyToRentOptions(this.widget.options);
  protected readonly assets = this.store.assets(() => ({
    sort: 'name',
    filters: { status: 'available' },
    pageSize: this.options.count,
  }));
}
