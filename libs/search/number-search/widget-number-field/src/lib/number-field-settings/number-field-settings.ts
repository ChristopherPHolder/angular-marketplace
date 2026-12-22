import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  NumberFieldExample,
  NumberFieldOptions,
  readNumberFieldOptions,
} from '../number-field-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'question', label: 'What it asks', type: 'text' },
    {
      name: 'examples',
      label: 'Examples to try',
      type: 'long-text',
      help: 'One per line: text',
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
const splitLine = (line: string) => line.split('|').map((part) => part.trim());

/** The studio's form for “Number field”. */
@Component({
  selector: 'search-number-field-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class NumberFieldSettings {
  readonly options = input<Partial<NumberFieldOptions>>({});
  readonly optionsChange = output<Partial<NumberFieldOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readNumberFieldOptions(this.options());
    return {
      ...options,
      examples: options.examples
        .map((item) => [item.text].join(' | '))
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      examples: linesOf(values['examples']).map((line): NumberFieldExample => {
        const [text = ''] = splitLine(line);
        return { text };
      }),
    });
  }
}
