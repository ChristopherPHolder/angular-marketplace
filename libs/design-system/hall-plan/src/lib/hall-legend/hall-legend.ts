import { Component, input } from '@angular/core';
import { PlaceState } from '../places/places';

export interface LegendEntry {
  readonly text: string;
  /** More about it, such as what it costs or how many are left. */
  readonly detail?: string;
  readonly state?: PlaceState;
  readonly color?: string;
  readonly shape?: 'seat' | 'wheelchair' | 'limited-view' | 'blocked';
}

/** Says what the colors and shapes of a hall mean. */
@Component({
  selector: 'ds-hall-legend',
  template: `
    <ul>
      @for (entry of entries(); track entry.text) {
        <li>
          <i
            [class]="(entry.state ?? 'open') + ' ' + (entry.shape ?? 'seat')"
            [style.--place]="entry.color"
          ></i>
          <span>{{ entry.text }}</span>
          @if (entry.detail) {
            <small>{{ entry.detail }}</small>
          }
        </li>
      }
    </ul>
  `,
  styleUrl: './hall-legend.scss',
})
export class HallLegend {
  readonly entries = input.required<readonly LegendEntry[]>();
}
