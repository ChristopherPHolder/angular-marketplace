import { Component, computed, inject } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { chosenAttributes } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { listingPrice } from '@marketplace/entities/listing/model';
import { PriceLabel } from '@marketplace/entities/price/ui';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { PriceBoxOptions, readPriceBoxOptions } from '../price-box-options';

/** What it costs, with the few answers that belong to it. */
@Component({
  selector: 'listing-price-box-widget',
  imports: [EmptyState, Field, MoneyPipe, PriceLabel, TextPipe],
  templateUrl: './price-box-widget.html',
  styleUrl: './price-box-widget.scss',
  host: {
    '[class]': 'design',
    '[hidden]': '!!listingId && !listing.hasValue()',
  },
})
export class PriceBoxWidget {
  private readonly widget = injectWidget<PriceBoxOptions>();
  private readonly store = inject(DetailsStore);
  private readonly market = inject(MarketStore).configuration;
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'in-a-box';
  protected readonly options = readPriceBoxOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly price = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return listing && listingPrice(listing);
  });
  protected readonly facts = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    const type = listing && this.market().catalog[listing.type];
    return type
      ? chosenAttributes(type, listing.attributes, this.options.attributes)
      : [];
  });
  protected readonly currency = computed(() => {
    const { selling } = this.market();
    const isOneOfSeveral = (selling?.currencies?.length ?? 0) > 1;
    return this.options.currency && isOneOfSeveral && !this.price()?.onRequest
      ? this.price()?.amount.currency
      : undefined;
  });
  protected readonly place = computed(() =>
    this.options.place && this.listing.hasValue()
      ? this.listing.value()?.location?.city
      : undefined,
  );
}
