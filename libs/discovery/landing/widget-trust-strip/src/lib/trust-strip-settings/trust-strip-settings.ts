import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  TrustStripOptions,
  TrustStripTopic,
  readTrustStripOptions,
} from '../trust-strip-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'topics',
      label: 'Reasons',
      type: 'long-text',
      help: 'One per line: title | text',
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
const splitLine = (line: string) => line.split('|').map((part) => part.trim());

/** The studio's form for “Trust strip”. */
@Component({
  selector: 'discovery-trust-strip-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class TrustStripSettings {
  readonly options = input<Partial<TrustStripOptions>>({});
  readonly optionsChange = output<Partial<TrustStripOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readTrustStripOptions(this.options());
    return {
      ...options,
      topics: options.topics
        .map((item) => [item.title, item.text].join(' | '))
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      topics: linesOf(values['topics']).map((line): TrustStripTopic => {
        const [title = '', text = ''] = splitLine(line);
        return { title, text };
      }),
    });
  }
}
