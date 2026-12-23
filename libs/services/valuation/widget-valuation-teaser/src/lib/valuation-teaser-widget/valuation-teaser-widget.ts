import { Component, computed, inject, signal } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { SearchField } from '@marketplace/design-system/search-field';
import { ValuationStore } from '@marketplace/services/valuation/data-access';
import { valueRange } from '@marketplace/services/valuation/util';
import {
  ValuationTeaserOptions,
  readValuationTeaserOptions,
} from '../valuation-teaser-options';

/**
 * What something is worth, in one line. On the page of a listing it is about
 * that one, and anywhere else about what somebody types.
 */
@Component({
  selector: 'services-valuation-teaser-widget',
  imports: [AmountPipe, Button, MarketLink, SearchField, TextPipe],
  template: `
    @if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @if (!listingId) {
      <p>{{ options.text | text }}</p>
      <ds-search-field
        [label]="'What do you want to sell?' | text"
        [placeholder]="'Its name, make or model' | text"
        [clearLabel]="'Clear' | text"
        [(value)]="words"
      />
    }
    <p class="range" aria-live="polite">
      @if (range(); as range) {
        <strong
          >{{ range.low | amount: 'money' }} –
          {{ range.high | amount: 'money' }}</strong
        >
        {{ 'Half of the similar things cost this much.' | text }}
      } @else if (similar.hasValue()) {
        {{ 'Too few to compare' | text }}
      }
    </p>
    <a
      dsButton
      variant="secondary"
      coreMarketLink="services/valuation"
      [marketLinkParams]="{
        listing: listingId,
        words: words() || undefined,
      }"
      >{{ 'Find your price' | text }}</a
    >
  `,
  styleUrl: './valuation-teaser-widget.scss',
})
export class ValuationTeaserWidget {
  private readonly store = inject(ValuationStore);
  private readonly widget = injectWidget<ValuationTeaserOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readValuationTeaserOptions(this.widget.options);
  protected readonly listingId = this.widget.context['listingId'];

  private readonly listing = this.store.listing(() => this.listingId);
  protected readonly words = signal('');
  protected readonly similar = this.store.similar(() => ({
    listing: this.listing.hasValue() ? this.listing.value() : undefined,
    words: this.words(),
  }));
  protected readonly range = computed(() =>
    this.similar.hasValue()
      ? valueRange(
          (this.similar.value()?.items ?? [])
            .filter(({ id }) => id !== this.listingId)
            .map(({ price }) => price.amount),
        )
      : undefined,
  );
}
