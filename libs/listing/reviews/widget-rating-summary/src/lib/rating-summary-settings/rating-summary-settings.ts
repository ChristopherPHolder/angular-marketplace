import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  RatingSummaryOptions,
  RatingSummaryTopic,
  readRatingSummaryOptions,
} from '../rating-summary-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'topics',
      label: 'Topics, with the words that belong to them',
      type: 'long-text',
      help: 'One per line: name | words',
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

/** The studio's form for “Rating summary”. */
@Component({
  selector: 'listing-rating-summary-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class RatingSummarySettings {
  readonly options = input<Partial<RatingSummaryOptions>>({});
  readonly optionsChange = output<Partial<RatingSummaryOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readRatingSummaryOptions(this.options());
    return {
      ...options,
      topics: options.topics
        .map((item) => [item.name, item.words.join('; ')].join(' | '))
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      topics: linesOf(values['topics']).map((line): RatingSummaryTopic => {
        const [name = '', words = ''] = splitLine(line);
        return { name, words: words.split(';').map((part) => part.trim()) };
      }),
    });
  }
}
