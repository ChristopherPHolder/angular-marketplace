import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  Measurement,
  readMeasurement,
  readMeasurementOptions,
} from '../measurement';
import { MeasurementPipe } from '../measurement-pipe';

/** Measurement on a card, where there is room for a few letters. */
@Component({
  selector: 'field-measurement-card-label',
  imports: [MeasurementPipe, TextPipe],
  template: `
    @if (value() | measurement: attribute().unit; as distance) {
      {{ isAway() ? ('{distance} away' | text: { distance }) : distance }}
    }
  `,
})
export class MeasurementCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Measurement | undefined, unknown>(undefined, {
    transform: readMeasurement,
  });

  protected readonly isAway = computed(
    () => readMeasurementOptions(this.attribute().settings).isAway,
  );
}
