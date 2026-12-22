import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { InOtherUnitsPipe } from '../in-other-units-pipe';
import {
  Measurement,
  noteAbout,
  readMeasurement,
  readMeasurementOptions,
  walkingTime,
} from '../measurement';
import { MeasurementPipe } from '../measurement-pipe';

/** Measurement on the page of a listing. */
@Component({
  selector: 'field-measurement-display',
  imports: [Badge, Icon, InOtherUnitsPipe, MeasurementPipe, TextPipe],
  template: `
    @if (options().isAway && value()) {
      <ds-icon name="map-pin" /> {{ value() | measurement: attribute().unit }}
      @if (minutes(); as minutes) {
        <span class="other">{{
          '{minutes} min on foot' | text: { minutes }
        }}</span>
      }
    } @else {
      {{ value() | measurement: attribute().unit }}
      @if (value() | inOtherUnits: attribute().unit; as other) {
        <span class="other">({{ other }})</span>
      }
    }
    @if (note(); as note) {
      <ds-badge tone="warning">{{ note | text }}</ds-badge>
    }
  `,
  styles: `
    .other {
      color: var(--color-text-muted);
    }
  `,
})
export class MeasurementDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Measurement | undefined, unknown>(undefined, {
    transform: readMeasurement,
  });

  protected readonly options = computed(() =>
    readMeasurementOptions(this.attribute().settings),
  );
  protected readonly note = computed(() => {
    const value = this.value();
    return value && noteAbout(value, this.attribute().unit, this.options());
  });
  protected readonly minutes = computed(() => {
    const value = this.value();
    return value && walkingTime(value, this.attribute().unit);
  });
}
