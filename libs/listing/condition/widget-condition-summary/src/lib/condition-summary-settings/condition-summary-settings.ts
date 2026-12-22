import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  ConditionSummaryLevel,
  ConditionSummaryOptions,
  readConditionSummaryOptions,
} from '../condition-summary-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'attribute',
      label: 'Attribute that holds the value',
      type: 'text',
    },
    {
      name: 'levels',
      label: 'Levels, the lowest first',
      type: 'long-text',
      help: 'One per line: name | text',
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

/** The studio's form for “Condition summary”. */
@Component({
  selector: 'listing-condition-summary-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ConditionSummarySettings {
  readonly options = input<Partial<ConditionSummaryOptions>>({});
  readonly optionsChange = output<Partial<ConditionSummaryOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readConditionSummaryOptions(this.options());
    return {
      ...options,
      levels: options.levels
        .map((item) => [item.name, item.text].join(' | '))
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      levels: linesOf(values['levels']).map((line): ConditionSummaryLevel => {
        const [name = '', text = ''] = splitLine(line);
        return { name, text };
      }),
    });
  }
}
