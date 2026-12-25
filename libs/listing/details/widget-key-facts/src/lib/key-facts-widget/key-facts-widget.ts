import { Component, computed, inject } from '@angular/core';
import { cardAttributes } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { KeyFactsList } from '../key-facts-list/key-facts-list';
import { KeyFactsOptions, readKeyFactsOptions } from '../key-facts-options';

/** The few facts people decide by, which the market picked for its cards. */
@Component({
  selector: 'listing-key-facts-widget',
  imports: [KeyFactsList, WidgetFrame],
  templateUrl: './key-facts-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class KeyFactsWidget {
  private readonly widget = injectWidget<KeyFactsOptions>();
  private readonly store = inject(DetailsStore);
  private readonly market = inject(MarketStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly look = this.widget.design === 'table' ? 'table' : 'icons';
  protected readonly options = readKeyFactsOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly facts = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    const type = listing && this.market.configuration().catalog[listing.type];
    return type
      ? cardAttributes(type, listing.attributes, this.options.count)
      : [];
  });
}
