import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { FewPipe } from '../few-pipe';
import { readTags } from '../tags';

/** Tags in a table, one line high. */
@Component({
  selector: 'field-tags-table-cell',
  imports: [FewPipe],
  template: ` {{ value() | few: 3 }} `,
})
export class TagsTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readTags,
  });
}
