import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Dimensions, dimensionUnit, readDimensions } from '../dimensions';
import { DimensionsPipe } from '../dimensions-pipe';

/** Next to other listings, all in the unit of the attribute so that numbers compare. */
@Component({
  selector: 'field-dimensions-comparison-cell',
  imports: [DimensionsPipe],
  template: ` {{ value() | dimensions: unit() }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class DimensionsComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Dimensions | undefined, unknown>(undefined, {
    transform: readDimensions,
  });

  protected readonly unit = computed(() =>
    dimensionUnit(this.attribute().unit),
  );
}
