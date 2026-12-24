import { Component, computed, inject } from '@angular/core';
import {
  cardAttributes,
  chosenAttributes,
} from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { KeyFactsChips } from '../key-facts-chips/key-facts-chips';
import { KeyFactsList } from '../key-facts-list/key-facts-list';
import { KeyFactsOptions, readKeyFactsOptions } from '../key-facts-options';

const looks = ['table', 'chips', 'icons'] as const;

/** The few facts people decide by, which the market picked for its cards. */
@Component({
  selector: 'listing-key-facts-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    KeyFactsChips,
    KeyFactsList,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './key-facts-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem var(--font-heading);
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
  protected readonly look =
    looks.find((look) => look === this.widget.design) ?? 'icons';
  protected readonly options = readKeyFactsOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly facts = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    const type = listing && this.market.configuration().catalog[listing.type];
    if (!type) return [];
    const { attributes, count } = this.options;
    return attributes.length
      ? chosenAttributes(type, listing.attributes, attributes)
      : cardAttributes(type, listing.attributes, count);
  });
}
