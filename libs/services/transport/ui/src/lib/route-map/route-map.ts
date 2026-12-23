import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { MapShape } from '@marketplace/core/maps/util';
import {
  CarriagePlace,
  kilometersOf,
} from '@marketplace/services/transport/util';
import { Bounds } from '@marketplace/toolkit/geometry';

/** From here to there. The line is straight, the kilometers are those of the road. */
@Component({
  selector: 'services-route-map',
  imports: [PlaceMap, TextPipe],
  template: `
    <core-map
      [label]="'The way it goes' | text"
      [places]="places()"
      [shapes]="shapes()"
      (areaChange)="areaChange.emit($event)"
    />
    <p>
      <span>{{ from().label }}</span>
      <strong>{{
        'about {kilometers} km' | text: { kilometers: kilometers() }
      }}</strong>
      <span>{{ to().label }}</span>
    </p>
  `,
  styleUrl: './route-map.scss',
})
export class RouteMap {
  readonly from = input.required<CarriagePlace>();
  readonly to = input.required<CarriagePlace>();
  /** What is below the route. The page loads it for the area on screen. */
  readonly ground = input<readonly MapShape[]>([]);
  readonly areaChange = output<Bounds>();

  protected readonly kilometers = computed(() =>
    kilometersOf({ from: this.from(), to: this.to() }),
  );
  protected readonly places = computed(() => [
    { ...this.from(), id: 'from', text: 'A' },
    { ...this.to(), id: 'to', text: 'B' },
  ]);
  protected readonly shapes = computed((): readonly MapShape[] => [
    ...this.ground(),
    {
      kind: 'route',
      points: [this.from().coordinates, this.to().coordinates],
    },
  ]);
}
