import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { MapCircle } from '@marketplace/core/maps/util';
import { MapOptions } from '../map-options';
import { MapPoint } from '../map-point';

/** The list leads: whoever is picked in it lights up on the map. */
@Component({
  selector: 'listing-map-list-first',
  imports: [PlaceMap, TextPipe],
  template: `<div class="beside">
    <ul>
      @for (place of places(); track place.id) {
        <li>
          <button
            type="button"
            [attr.aria-pressed]="selected() === place.id"
            (click)="selected.set(place.id)"
          >
            <strong>{{ place.label }}</strong>
            <span>{{ place.note }}</span>
          </button>
        </li>
      }
    </ul>
    <core-map
      [label]="options().title | text"
      [places]="places()"
      [circle]="around()"
      [(selected)]="selected"
    />
  </div>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .beside {
      display: grid;
      gap: calc(var(--space) * 4);
    }
    @container (width >= 44rem) {
      .beside {
        grid-template-columns: 1fr 2fr;
      }
    }
    core-map {
      display: block;
      block-size: 22rem;
    }
    button {
      display: grid;
      inline-size: 100%;
      min-block-size: 44px;
      padding: calc(var(--space) * 3);
      border: 0;
      border-block-end: 1px solid var(--color-border);
      background: none;
      color: inherit;
      font: inherit;
      text-align: start;
      cursor: pointer;
    }
    [aria-pressed='true'] {
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
    }
    span {
      color: var(--color-text-muted);
    }
  `,
})
export class MapListFirst {
  readonly options = input.required<MapOptions>();
  readonly places = input.required<readonly MapPoint[]>();
  readonly around = input.required<MapCircle>();

  protected readonly selected = signal<string | undefined>(undefined);
}
