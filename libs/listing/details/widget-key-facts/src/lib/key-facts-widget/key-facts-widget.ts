import { Component, computed, inject } from '@angular/core';
import {
  cardAttributes,
  chosenAttributes,
} from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { KeyFactsChips } from '../key-facts-chips/key-facts-chips';
import { KeyFactsList } from '../key-facts-list/key-facts-list';
import { KeyFactsToScale } from '../key-facts-to-scale/key-facts-to-scale';
import { KeyFactsOptions, readKeyFactsOptions } from '../key-facts-options';
import { metersOf } from '../meters-of';

const looks = ['table', 'chips', 'icons', 'figures', 'to-scale'] as const;

/** The few facts people decide by, which the market picked for its cards. */
@Component({
  selector: 'listing-key-facts-widget',
  imports: [
    KeyFactsChips,
    KeyFactsList,
    KeyFactsToScale,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './key-facts-widget.html',
  styles: `
    :host {
      display: block;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem var(--font-heading);
    }
  `,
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
  /** How long it is, and a drawing of something like it. */
  protected readonly drawn = computed(() => {
    const fact = this.facts().find((one) => metersOf(one));
    const answers = Object.values(
      (this.listing.hasValue() && this.listing.value()?.attributes) || {},
    );
    const drawing = this.options.drawings.find(({ answer }) =>
      answers.includes(answer),
    );
    return fact && drawing && { fact, picture: drawing.picture };
  });
}
