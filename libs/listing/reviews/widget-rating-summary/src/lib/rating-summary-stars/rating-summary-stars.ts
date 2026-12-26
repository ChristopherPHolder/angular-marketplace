import { Component, booleanAttribute, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Rating } from '@marketplace/design-system/rating';
import { ReviewSummary } from '@marketplace/listing/reviews/util';

/** The average, in stars and in words. */
@Component({
  selector: 'listing-rating-summary-stars',
  imports: [Link, MarketLink, NumberPipe, Rating, TextPipe],
  template: `<p>
    @if (summary().average; as average) {
      <strong>{{ average | number: { minimumFractionDigits: 1 } }}</strong>
      <ds-rating
        [value]="average"
        [label]="'{rating} out of 5 stars' | text: { rating: average }"
      />
    }
    <a
      dsLink
      look="quiet"
      coreMarketLink="listing/reviews"
      [marketLinkParams]="{ listingId: listingId() }"
      >{{ '{count} reviews' | text: { count: summary().total } }}</a
    >
  </p>`,
  styles: `
    p {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
      margin: 0;
    }
    strong {
      font: 700 2.5rem / 1 var(--font-heading);
    }
    :host([data-look='line']) {
      p {
        gap: calc(var(--space) * 2);
      }
      strong {
        font: inherit;
        font-weight: 600;
      }
    }
  `,
  host: { '[attr.data-look]': "isLine() ? 'line' : null" },
})
export class RatingSummaryStars {
  readonly summary = input.required<ReviewSummary>();
  readonly listingId = input<string>();
  /** As small as text, such as below the name of what it is about. */
  readonly isLine = input(false, { transform: booleanAttribute });
}
