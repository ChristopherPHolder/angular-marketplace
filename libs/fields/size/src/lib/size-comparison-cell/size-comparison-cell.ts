import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readSize } from '../size';
import { SizePipe } from '../size-pipe';

/** Size next to other listings. */
@Component({
  selector: 'field-size-comparison-cell',
  imports: [SizePipe],
  template: ` {{ value() | size: attribute().unit }} `,
})
export class SizeComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSize,
  });
}
