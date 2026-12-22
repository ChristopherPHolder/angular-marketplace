import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { InOtherUnitsPipe } from '../in-other-units-pipe';
import { Measurement, readMeasurement } from '../measurement';
import { MeasurementPipe } from '../measurement-pipe';

/** Measurement on the page of a listing. */
@Component({
  selector: 'field-measurement-display',
  imports: [InOtherUnitsPipe, MeasurementPipe],
  template: `
    {{ value() | measurement: attribute().unit }}
    @if (value() | inOtherUnits: attribute().unit; as other) {
      <span class="other">({{ other }})</span>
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
}
