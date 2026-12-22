import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Share, readComposition } from '../composition';
import { SharesPipe } from '../shares-pipe';

/** Composition next to other listings. */
@Component({
  selector: 'field-composition-comparison-cell',
  imports: [SharesPipe],
  template: ` {{ value() | shares }} `,
})
export class CompositionComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Share[] | undefined, unknown>(undefined, {
    transform: readComposition,
  });
}
