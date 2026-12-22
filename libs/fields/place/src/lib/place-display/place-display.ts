import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Place, mapLinkOf, pointIn, readPlace } from '../place';
import { PlacePipe } from '../place-pipe';

/** Place on the page of a listing. */
@Component({
  selector: 'field-place-display',
  imports: [Icon, Link, PlacePipe, TextPipe],
  template: `
    @if (value(); as place) {
      <span><ds-icon name="map-pin" /> {{ place | place }}</span>
    }
    @if (map(); as map) {
      <a
        dsLink
        look="standalone"
        [href]="map"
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
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class PlaceDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Place | undefined, unknown>(undefined, {
    transform: readPlace,
  });

  protected readonly map = computed(() => {
    const point = pointIn(this.value());
    return point && mapLinkOf(point);
  });
}
