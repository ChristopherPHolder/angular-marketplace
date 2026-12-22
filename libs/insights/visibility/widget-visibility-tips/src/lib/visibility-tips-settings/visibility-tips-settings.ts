import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  VisibilityTipsOptions,
  VisibilityTipsTopic,
  readVisibilityTipsOptions,
} from '../visibility-tips-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'topics',
      label: 'Tips',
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

/** The studio's form for “Visibility tips”. */
@Component({
  selector: 'insights-visibility-tips-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class VisibilityTipsSettings {
  readonly options = input<Partial<VisibilityTipsOptions>>({});
  readonly optionsChange = output<Partial<VisibilityTipsOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readVisibilityTipsOptions(this.options());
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
      topics: linesOf(values['topics']).map((line): VisibilityTipsTopic => {
        const [title = '', text = ''] = splitLine(line);
        return { title, text };
      }),
    });
  }
}
