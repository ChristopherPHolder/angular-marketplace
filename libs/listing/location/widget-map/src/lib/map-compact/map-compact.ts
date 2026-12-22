import { Component, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { MapCircle } from '@marketplace/core/maps/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { MapOptions } from '../map-options';
import { MapPoint } from '../map-point';

/** Where it is in words. The map opens when somebody wants it. */
@Component({
  selector: 'listing-map-compact',
  imports: [Button, Icon, PlaceMap, TextPipe],
  template: `<p>
      <ds-icon name="map-pin" /> <strong>{{ places()[0].label }}</strong>
      <span>{{ places()[0].note }}</span>
    </p>
    <button
      type="button"
      dsButton
      variant="ghost"
      size="small"
      [attr.aria-expanded]="isOpen()"
      (click)="isOpen.set(!isOpen())"
    >
      {{ (isOpen() ? 'Hide the map' : 'Show the map') | text }}
    </button>
    @if (isOpen()) {
      <core-map
        [label]="options().title | text"
        [places]="places()"
        [circle]="around()"
        [(selected)]="selected"
      />
    }`,
  styles: `
    p {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
      margin: 0;
    }
    span {
      color: var(--color-text-muted);
    }
    core-map {
      display: block;
      block-size: 16rem;
      margin-block-start: calc(var(--space) * 2);
    }
  `,
})
export class MapCompact {
  readonly options = input.required<MapOptions>();
  readonly places = input.required<readonly MapPoint[]>();
  readonly around = input.required<MapCircle>();

  protected readonly selected = signal<string | undefined>(undefined);
  protected readonly isOpen = signal(false);
}
