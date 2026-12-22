import { Component, computed, inject } from '@angular/core';
import { cardAttributes } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { KeyFactsCards } from '../key-facts-cards/key-facts-cards';
import { KeyFactsChips } from '../key-facts-chips/key-facts-chips';
import { KeyFactsIcons } from '../key-facts-icons/key-facts-icons';
import { KeyFactsOptions, readKeyFactsOptions } from '../key-facts-options';
import { KeyFactsSkeleton } from '../key-facts-skeleton/key-facts-skeleton';
import { KeyFactsTable } from '../key-facts-table/key-facts-table';

/** The few facts people decide by, which the market picked for its cards. */
@Component({
  selector: 'listing-key-facts-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    KeyFactsCards,
    KeyFactsChips,
    KeyFactsIcons,
    KeyFactsSkeleton,
    KeyFactsTable,
    TextPipe,
  ],
  templateUrl: './key-facts-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !facts().length))`,
  },
})
export class KeyFactsWidget {
  private readonly widget = injectWidget<KeyFactsOptions>();
  private readonly store = inject(DetailsStore);
  private readonly market = inject(MarketStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'icons';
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
