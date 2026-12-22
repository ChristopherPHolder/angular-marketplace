import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Link } from '@marketplace/design-system/link';
import { Coordinates } from '@marketplace/toolkit/geometry';
import { mapLinkOf, readCoordinates } from '../coordinates';
import { CoordinatesPipe } from '../coordinates-pipe';

/** Coordinates on the page of a listing. */
@Component({
  selector: 'field-coordinates-display',
  imports: [CoordinatesPipe, Link, TextPipe],
  template: `
    @if (value(); as place) {
      <span class="place">{{ place | coordinates }}</span>
      <a
        dsLink
        look="standalone"
        [href]="map()"
        [newTabLabel]="'opens in a new tab' | text"
        >{{ 'Show on a map' | text }}</a
      >
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space) calc(var(--space) * 3);
    }
    .place {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class CoordinatesDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Coordinates | undefined, unknown>(undefined, {
    transform: readCoordinates,
  });

  protected readonly map = computed(() => {
    const place = this.value();
    return place && mapLinkOf(place);
  });
}
