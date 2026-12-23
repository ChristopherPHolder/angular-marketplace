import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PriceListCard } from '@marketplace/entities/price-list/ui';
import { BundlesStore } from '@marketplace/quoting/bundles/data-access';
import {
  BestBundleOptions,
  readBestBundleOptions,
} from '../best-bundle-options';

/** The lists with the biggest reduction. */
@Component({
  selector: 'quoting-best-bundle-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PriceListCard,
    TextPipe,
  ],
  templateUrl: './best-bundle-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((priceLists.hasValue() && !priceLists.value().items.length))`,
  },
})
export class BestBundleWidget {
  private readonly widget = injectWidget<BestBundleOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BundlesStore);
  protected readonly options = readBestBundleOptions(this.widget.options);
  protected readonly priceLists = this.store.priceLists(() => ({
    sort: '-discount',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
