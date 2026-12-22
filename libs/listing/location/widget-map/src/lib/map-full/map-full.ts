import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { MapCircle } from '@marketplace/core/maps/util';
import { MapOptions } from '../map-options';
import { MapPoint } from '../map-point';

/** The map, with all places named below it. */
@Component({
  selector: 'listing-map-full',
  imports: [PlaceMap, TextPipe],
  template: `<core-map
      [label]="options().title | text"
      [places]="places()"
      [circle]="around()"
      [(selected)]="selected"
    />
    <ul>
      @for (place of places(); track place.id) {
        <li>
          <strong>{{ place.label }}</strong> <span>{{ place.note }}</span>
        </li>
      }
    </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    core-map {
      display: block;
      block-size: 22rem;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
      gap: calc(var(--space) * 4);
      margin-block-start: calc(var(--space) * 4);
    }
    span {
      display: block;
      color: var(--color-text-muted);
    }
  `,
})
export class MapFull {
  readonly options = input.required<MapOptions>();
  readonly places = input.required<readonly MapPoint[]>();
  readonly around = input.required<MapCircle>();

  protected readonly selected = signal<string | undefined>(undefined);
}
