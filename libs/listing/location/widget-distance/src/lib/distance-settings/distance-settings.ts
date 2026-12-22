import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  DistanceExample,
  DistanceOptions,
  readDistanceOptions,
} from '../distance-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'attribute', label: 'Attribute that holds the rows', type: 'text' },
    { name: 'question', label: 'What it asks', type: 'text' },
    {
      name: 'examples',
      label: 'Examples to try',
      type: 'long-text',
      help: 'One per line: text',
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
const splitLine = (line: string) => line.split('|').map((part) => part.trim());

/** The studio's form for “Distance”. */
@Component({
  selector: 'listing-distance-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class DistanceSettings {
  readonly options = input<Partial<DistanceOptions>>({});
  readonly optionsChange = output<Partial<DistanceOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readDistanceOptions(this.options());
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
      examples: linesOf(values['examples']).map((line): DistanceExample => {
        const [text = ''] = splitLine(line);
        return { text };
      }),
    });
  }
}
