import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';

/** One tile among others. */
@Component({
  selector: 'discovery-deal-of-the-day-tile',
  imports: [Badge, ListingMinimalCard, TextPipe],
  template: `<div class="tile">
    <ds-badge tone="danger" variant="solid">{{
      '{percent}% off' | text: { percent: saved() }
    }}</ds-badge>
    <entity-listing-minimal-card
      [listing]="listing()"
      [link]="'listing/details/' + listing().id"
    />
  </div>`,
  styles: `
    .tile {
      position: relative;
      max-inline-size: 20rem;
    }
    ds-badge {
      position: absolute;
      inset-block-start: calc(var(--space) * 2);
      inset-inline-start: calc(var(--space) * 2);
      z-index: 1;
    }
  `,
})
export class DealOfTheDayTile {
  readonly listing = input.required<Listing>();
  readonly saved = input.required<number>();
}
