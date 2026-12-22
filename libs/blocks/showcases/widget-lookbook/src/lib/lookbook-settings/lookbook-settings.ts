import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  LookbookOptions,
  Spot,
  readLookbookOptions,
} from '../lookbook-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Text below it', type: 'text' },
    { name: 'label', label: 'Text of the button', type: 'text' },
    { name: 'link', label: 'Where the button leads', type: 'text' },
    {
      name: 'picture',
      label: 'Address of a picture with several things on it',
      type: 'text',
    },
    { name: 'shows', label: 'What one sees on the picture', type: 'text' },
    {
      name: 'spots',
      label: 'What is on the picture, and where',
      type: 'long-text',
      help: 'One per line: listing | left | top',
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

/** The studio's form for “Lookbook”. */
@Component({
  selector: 'blocks-lookbook-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class LookbookSettings {
  readonly options = input<Partial<LookbookOptions>>({});
  readonly optionsChange = output<Partial<LookbookOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readLookbookOptions(this.options());
    return {
      ...options,
      spots: options.spots
        .map((item) => [item.listing, item.left, item.top].join(' | '))
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      spots: linesOf(values['spots']).map((line): Spot => {
        const [listing = '', left = '', top = ''] = splitLine(line);
        return { listing, left: Number(left), top: Number(top) };
      }),
    });
  }
}
