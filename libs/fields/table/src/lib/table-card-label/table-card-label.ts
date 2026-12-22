import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { readTable } from '../table';

/** On a card, which only has room for how many lines there are: "Service book (3)". */
@Component({
  selector: 'field-table-card-label',
  imports: [NumberPipe, TextPipe],
  template: `
    @if (value(); as rows) {
      <!-- The card reads the name out already. -->
      <span aria-hidden="true">{{ attribute().label | text }}</span> ({{
        rows.length | number
      }})
    }
  `,
})
export class TableCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readTable,
  });
}
