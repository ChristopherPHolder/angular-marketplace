import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  ButtonRowOptions,
  RowButton,
  readButtonRowOptions,
} from '../button-row-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Text below it', type: 'text' },
    {
      name: 'buttons',
      label: 'Buttons',
      type: 'long-text',
      help: 'One per line: label | link',
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
const splitLine = (line: string) => line.split('|').map((part) => part.trim());

/** The studio's form for “Button row”. */
@Component({
  selector: 'blocks-button-row-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ButtonRowSettings {
  readonly options = input<Partial<ButtonRowOptions>>({});
  readonly optionsChange = output<Partial<ButtonRowOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readButtonRowOptions(this.options());
    return {
      ...options,
      buttons: options.buttons
        .map((item) => [item.label, item.link].join(' | '))
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      buttons: linesOf(values['buttons']).map((line): RowButton => {
        const [label = '', link = ''] = splitLine(line);
        return { label, link };
      }),
    });
  }
}
