import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Measurement, readMeasurement } from '../measurement';
import { MeasurementPipe } from '../measurement-pipe';

/** Measurement in a table, one line high. */
@Component({
  selector: 'field-measurement-table-cell',
  imports: [MeasurementPipe],
  template: ` {{ value() | measurement: attribute().unit }} `,
  styles: `
    :host {
      display: block;
      text-align: var(--figures, end);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class MeasurementTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Measurement | undefined, unknown>(undefined, {
    transform: readMeasurement,
  });
}
