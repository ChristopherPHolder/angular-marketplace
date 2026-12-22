import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  ContentsListOptions,
  readContentsListOptions,
} from '../contents-list-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'headings',
      label: 'Headings of the blocks it leads to',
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

/** The studio's form for “Contents list”. */
@Component({
  selector: 'blocks-contents-list-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ContentsListSettings {
  readonly options = input<Partial<ContentsListOptions>>({});
  readonly optionsChange = output<Partial<ContentsListOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readContentsListOptions(this.options());
    return {
      ...options,
      headings: options.headings.join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      headings: linesOf(values['headings']),
    });
  }
}
