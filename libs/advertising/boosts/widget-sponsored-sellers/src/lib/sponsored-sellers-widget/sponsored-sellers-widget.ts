import { Component, inject } from '@angular/core';
import { BoostsStore } from '@marketplace/advertising/boosts/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SellerCard } from '@marketplace/entities/seller/ui';
import {
  SponsoredSellersOptions,
  readSponsoredSellersOptions,
} from '../sponsored-sellers-options';

/** Sellers who pay to be introduced. */
@Component({
  selector: 'advertising-sponsored-sellers-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SellerCard,
    TextPipe,
  ],
  templateUrl: './sponsored-sellers-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((sellers.hasValue() && !sellers.value().items.length))`,
  },
})
export class SponsoredSellersWidget {
  private readonly widget = injectWidget<SponsoredSellersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BoostsStore);
  protected readonly options = readSponsoredSellersOptions(this.widget.options);
  protected readonly sellers = this.store.sellers(() => ({
    sort: '-rating',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
