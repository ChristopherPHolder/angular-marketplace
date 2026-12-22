import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  columnsOf,
  mostLinesOf,
} from '@marketplace/core/catalog/util';
import { RowsControl } from '@marketplace/core/forms/ui';
import { readTable } from '../table';

/** In the sell form: one line after the other, with a question for every column. */
@Component({
  selector: 'field-table-form-input',
  imports: [RowsControl],
  template: `
    <core-rows-control
      [columns]="columns()"
      [most]="most()"
      [value]="value() ?? []"
      (valueChange)="valueChange.emit(read($event))"
    />
  `,
})
export class TableFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readTable,
  });
  readonly valueChange = output<readonly string[] | undefined>();

  protected readonly columns = computed(() => columnsOf(this.attribute()));
  protected readonly most = computed(() => mostLinesOf(this.attribute()));
  protected readonly read = readTable;
}
