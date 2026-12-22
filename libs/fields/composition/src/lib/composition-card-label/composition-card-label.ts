import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Share, readComposition } from '../composition';
import { SharesPipe } from '../shares-pipe';

/** Composition on a card, where there is room for a few letters. */
@Component({
  selector: 'field-composition-card-label',
  imports: [SharesPipe],
  template: ` {{ value() | shares: 'short' }} `,
})
export class CompositionCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Share[] | undefined, unknown>(undefined, {
    transform: readComposition,
  });
}
