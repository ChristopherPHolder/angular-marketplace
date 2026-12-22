import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { TextTableOptions, readTextTableOptions } from '../text-table-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'columns',
      label: 'Names of the columns',
      type: 'long-text',
      help: 'One per line',
    },
    {
      name: 'rows',
      label: 'Rows, with | between the columns',
      type: 'long-text',
      help: 'One per line',
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

/** The studio's form for “Text table”. */
@Component({
  selector: 'blocks-text-table-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class TextTableSettings {
  readonly options = input<Partial<TextTableOptions>>({});
  readonly optionsChange = output<Partial<TextTableOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readTextTableOptions(this.options());
    return {
      ...options,
      columns: options.columns.join('\n'),
      rows: options.rows.join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      columns: linesOf(values['columns']),
      rows: linesOf(values['rows']),
    });
  }
}
