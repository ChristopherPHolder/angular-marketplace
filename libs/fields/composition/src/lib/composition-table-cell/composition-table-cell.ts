import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Share, readComposition } from '../composition';
import { SharesPipe } from '../shares-pipe';

/** Composition in a table, one line high. */
@Component({
  selector: 'field-composition-table-cell',
  imports: [SharesPipe],
  template: `
    <span [title]="value() | shares">{{ value() | shares: 'short' }}</span>
  `,
  styles: `
    :host {
      white-space: nowrap;
    }
  `,
})
export class CompositionTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Share[] | undefined, unknown>(undefined, {
    transform: readComposition,
  });
}
