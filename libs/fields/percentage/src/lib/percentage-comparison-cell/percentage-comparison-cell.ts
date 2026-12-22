import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readPercentage } from '../percentage';
import { PercentagePipe } from '../percentage-pipe';

/** Percentage next to other listings. */
@Component({
  selector: 'field-percentage-comparison-cell',
  imports: [PercentagePipe],
  template: ` {{ value() | percentage }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class PercentageComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readPercentage,
  });
}
