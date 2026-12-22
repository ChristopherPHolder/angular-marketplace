import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Distance, complete, readDistance, walkingTime } from '../distance';
import { DistancePipe } from '../distance-pipe';

/** Distance on the page of a listing. */
@Component({
  selector: 'field-distance-display',
  imports: [DistancePipe, Icon, TextPipe],
  template: `
    @if (value(); as distance) {
      <ds-icon name="map-pin" /> {{ distance | distance: attribute().unit }}
      @if (minutes(); as minutes) {
        <span class="walk">{{
          '{minutes} min on foot' | text: { minutes }
        }}</span>
      }
    }
  `,
  styles: `
    .walk {
      color: var(--color-text-muted);
    }
  `,
})
export class DistanceDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Distance | undefined, unknown>(undefined, {
    transform: readDistance,
  });

  protected readonly minutes = computed(() => {
    const distance = this.value();
    return distance && walkingTime(complete(distance, this.attribute().unit));
  });
}
