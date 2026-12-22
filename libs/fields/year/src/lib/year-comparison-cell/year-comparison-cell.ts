import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readYear } from '../year';

/** Year next to other listings. */
@Component({
  selector: 'field-year-comparison-cell',
  template: ` {{ value() }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class YearComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readYear,
  });
}
