import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readDuration } from '../duration';
import { DurationPipe } from '../duration-pipe';

/** Duration next to other listings. */
@Component({
  selector: 'field-duration-comparison-cell',
  imports: [DurationPipe],
  template: ` {{ value() | duration: attribute().unit }} `,
  styles: `
    :host {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class DurationComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readDuration,
  });
}
