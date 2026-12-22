import { Component, computed, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { MapPlace } from '@marketplace/core/maps/util';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingRow } from '@marketplace/entities/listing/ui';

/** Nearly nothing but the map. A pin brings up its listing at the bottom. */
@Component({
  selector: 'search-result-map-full-screen',
  imports: [ListingRow, PlaceMap, TextPipe],
  template: `<div class="stage">
    <core-map
      [label]="'What there is, on a map' | text"
      [places]="places()"
      [(selected)]="selected"
    />
    @if (chosen(); as listing) {
      <div class="card" aria-live="polite">
        <entity-listing-row
          [listing]="listing"
          [link]="'listing/details/' + listing.id"
        />
      </div>
    }
  </div>`,
  styles: `
    .stage {
      position: relative;
    }
    core-map {
      display: block;
      block-size: min(78svh, 52rem);
    }
    .card {
      position: absolute;
      inset: auto calc(var(--space) * 3) calc(var(--space) * 3);
      z-index: 1;
      max-inline-size: 30rem;
      padding: calc(var(--space) * 3);
      border-radius: var(--radius);
      background: var(--color-surface);
      box-shadow: var(--shadow-large, 0 8px 24px rgb(0 0 0 / 0.2));
    }
  `,
})
export class ResultMapFullScreen {
  readonly listings = input.required<readonly Listing[]>();
  readonly places = input.required<readonly MapPlace[]>();

  protected readonly selected = signal<string | undefined>(undefined);
  protected readonly chosen = computed(() =>
    this.listings().find(({ id }) => id === this.selected()),
  );
}
