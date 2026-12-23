import { Component, computed, inject, signal } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { contributeToPage } from '@marketplace/core/page-state/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { PRICE_PARTS } from '@marketplace/entities/listing/model';
import { InsuranceStore } from '@marketplace/services/insurance/data-access';
import { coverPrices, kindOfThing } from '@marketplace/services/insurance/util';
import {
  InsuranceOfferOptions,
  readInsuranceOfferOptions,
} from '../insurance-offer-options';

const NONE = '';
const USUAL_EXCESS = 150;

/**
 * Adds a cover for the first year to the listing on this page. The price of the
 * page counts it; our server works it out again before anybody pays.
 */
@Component({
  selector: 'services-insurance-offer-widget',
  imports: [AmountPipe, MarketLink, Radio, RadioOption, TextPipe],
  template: `
    @if (covers(); as covers) {
      @if (!label) {
        <h2>{{ options.title | text }}</h2>
      }
      <ds-radio [label]="options.title | text" [(value)]="chosen">
        <ds-radio-option value="">{{
          'Without insurance' | text
        }}</ds-radio-option>
        @for (one of covers; track one.cover.name) {
          <ds-radio-option
            [value]="one.cover.name"
            [description]="one.cover.text | text"
          >
            {{ one.cover.name | text }}
            @let yearly = one.yearly | amount: 'money';
            {{ '{price} for a year' | text: { price: yearly } }}
          </ds-radio-option>
        }
      </ds-radio>
      <a coreMarketLink="services/insurance" [marketLinkParams]="details()">{{
        'What is covered?' | text
      }}</a>
    }
  `,
  styleUrl: './insurance-offer-widget.scss',
  host: { '[hidden]': '!covers()' },
})
export class InsuranceOfferWidget {
  private readonly widget = injectWidget<InsuranceOfferOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readInsuranceOfferOptions(this.widget.options);
  private readonly found = inject(InsuranceStore).listing(
    () => this.widget.context['listingId'],
  );
  private readonly listing = computed(() =>
    this.found.hasValue() ? this.found.value() : undefined,
  );

  protected readonly chosen = signal(NONE);
  protected readonly covers = computed(() => {
    const listing = this.listing();
    // What is rented belongs to somebody who insures it already.
    if (!listing || listing.per !== 'once') return undefined;
    const { amount } = listing.price;
    if (amount < this.options.from) return undefined;
    return coverPrices({
      kind: kindOfThing(listing.attributes, amount),
      worth: amount,
      claims: 0,
      excess: USUAL_EXCESS,
    });
  });
  protected readonly details = computed(() => ({
    listing: this.listing()?.id,
    cover: this.chosen() || undefined,
  }));

  constructor() {
    contributeToPage(PRICE_PARTS, 'services/insurance', () => {
      const chosen = this.covers()?.find(
        ({ cover }) => cover.name === this.chosen(),
      );
      const currency = this.listing()?.price.currency;
      return chosen && currency
        ? {
            label: 'Insurance for a year',
            amount: { amount: chosen.yearly, currency },
            per: 'piece',
          }
        : undefined;
    });
  }
}
