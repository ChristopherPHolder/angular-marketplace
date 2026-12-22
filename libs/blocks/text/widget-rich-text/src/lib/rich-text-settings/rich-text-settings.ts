import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { RichTextOptions, readRichTextOptions } from '../rich-text-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'lines',
      label: 'The text',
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

/** The studio's form for “Rich text”. */
@Component({
  selector: 'blocks-rich-text-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class RichTextSettings {
  readonly options = input<Partial<RichTextOptions>>({});
  readonly optionsChange = output<Partial<RichTextOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readRichTextOptions(this.options());
    return {
      ...options,
      lines: options.lines.join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      lines: linesOf(values['lines']),
    });
  }
}
