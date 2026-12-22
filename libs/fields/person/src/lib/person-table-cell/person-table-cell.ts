import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Person, readPerson } from '../person';

/** Person in a table, one line high. */
@Component({
  selector: 'field-person-table-cell',
  template: ` {{ value()?.name }} `,
})
export class PersonTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Person | undefined, unknown>(undefined, {
    transform: readPerson,
  });
}
