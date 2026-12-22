import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';

/** The same in words. */
@Component({
  selector: 'listing-listing-map-page-figures',
  imports: [Button, MarketLink, TextPipe],
  template: `<h2>
      {{ listing().location.city }}, {{ listing().location.country }}
    </h2>
    <p>
      {{
        'The circle shows the area. The exact address comes after you agree on a time.'
          | text
      }}
    </p>
    <a
      dsButton
      variant="secondary"
      [coreMarketLink]="'listing/details/' + listing().id"
      >{{ 'Back to the listing' | text }}</a
    >`,
  styles: `
    h2 {
      margin: calc(var(--space) * 5) 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      color: var(--color-text-muted);
    }
  `,
})
export class ListingMapPageFigures {
  readonly listing = input.required<Listing>();
}
