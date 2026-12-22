import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { MapPlace } from '@marketplace/core/maps/util';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingRow } from '@marketplace/entities/listing/ui';

/**
 * The list beside its map. What somebody points at in one lights up in the
 * other.
 */
@Component({
  selector: 'search-result-map-split',
  imports: [ListingRow, PlaceMap, TextPipe],
  template: `<div class="split">
    <ul>
      @for (listing of listings(); track listing.id) {
        <li
          [class.chosen]="listing.id === selected()"
          (mouseenter)="selected.set(listing.id)"
          (focusin)="selected.set(listing.id)"
        >
          <entity-listing-row
            [listing]="listing"
            [link]="'listing/details/' + listing.id"
          />
        </li>
      }
    </ul>
    <core-map
      [label]="'What there is, on a map' | text"
      [places]="places()"
      [(selected)]="selected"
    />
  </div>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .split {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    core-map {
      display: block;
      block-size: min(60svh, 36rem);
    }
    li {
      padding: calc(var(--space) * 2);
      border-radius: var(--radius);
    }
    .chosen {
      background: var(--color-surface);
      box-shadow: inset 3px 0 var(--color-primary);
    }
    @container (width < 48rem) {
      core-map {
        order: -1;
      }
    }
    @container (width >= 48rem) {
      .split {
        grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
      }
      core-map {
        position: sticky;
        inset-block-start: calc(var(--frame-top, 0px) + var(--space) * 4);
      }
    }
  `,
})
export class ResultMapSplit {
  readonly listings = input.required<readonly Listing[]>();
  readonly places = input.required<readonly MapPlace[]>();

  protected readonly selected = signal<string | undefined>(undefined);
}
