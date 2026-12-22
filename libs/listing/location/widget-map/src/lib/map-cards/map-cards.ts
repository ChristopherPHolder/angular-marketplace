import { Component, input } from '@angular/core';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { MapPoint } from '../map-point';

/** A card for each place, each with its own small map. */
@Component({
  selector: 'listing-map-cards',
  imports: [PlaceMap],
  template: `<ul>
    @for (place of places(); track place.id) {
      <li>
        <core-map [label]="place.label" [places]="[place]" />
        <strong>{{ place.label }}</strong>
        <span>{{ place.note }}</span>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    li {
      display: grid;
      gap: var(--space);
      overflow: hidden;
      padding-block-end: calc(var(--space) * 3);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
    }
    core-map {
      display: block;
      block-size: 9rem;
    }
    strong,
    span {
      padding-inline: calc(var(--space) * 3);
    }
    span {
      color: var(--color-text-muted);
    }
  `,
})
export class MapCards {
  readonly places = input.required<readonly MapPoint[]>();
}
