import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Measurement, readMeasurement } from '../measurement';
import { MeasurementPipe } from '../measurement-pipe';

/** Measurement next to other listings. */
@Component({
  selector: 'field-measurement-comparison-cell',
  imports: [MeasurementPipe],
  template: ` {{ value() | measurement: attribute().unit : 'compared' }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class MeasurementComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Measurement | undefined, unknown>(undefined, {
    transform: readMeasurement,
  });
}
