import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { MapCircle } from '@marketplace/core/maps/util';
import { MapOptions } from '../map-options';
import { MapPoint } from '../map-point';

/** Nothing but the map, from edge to edge. */
@Component({
  selector: 'listing-map-map-only',
  imports: [PlaceMap, TextPipe],
  template: `<core-map
    [label]="options().title | text"
    [places]="places()"
    [circle]="around()"
    [(selected)]="selected"
  />`,
  styles: `
    core-map {
      display: block;
      block-size: min(60svh, 34rem);
    }
  `,
})
export class MapMapOnly {
  readonly options = input.required<MapOptions>();
  readonly places = input.required<readonly MapPoint[]>();
  readonly around = input.required<MapCircle>();

  protected readonly selected = signal<string | undefined>(undefined);
}
