import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Measurement, readMeasurement } from '../measurement';
import { MeasurementPipe } from '../measurement-pipe';

/** Measurement on a card, where there is room for a few letters. */
@Component({
  selector: 'field-measurement-card-label',
  imports: [MeasurementPipe],
  template: ` {{ value() | measurement: attribute().unit }} `,
})
export class MeasurementCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Measurement | undefined, unknown>(undefined, {
    transform: readMeasurement,
  });
}
