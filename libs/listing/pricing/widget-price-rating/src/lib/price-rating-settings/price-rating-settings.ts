import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  PriceRatingLevel,
  PriceRatingOptions,
  readPriceRatingOptions,
} from '../price-rating-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'levels',
      label: 'Levels, the lowest first',
      type: 'long-text',
      help: 'One per line: name | text | from',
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

/** The studio's form for “Price rating”. */
@Component({
  selector: 'listing-price-rating-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class PriceRatingSettings {
  readonly options = input<Partial<PriceRatingOptions>>({});
  readonly optionsChange = output<Partial<PriceRatingOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readPriceRatingOptions(this.options());
    return {
      ...options,
      levels: options.levels
        .map((item) => [item.name, item.text, item.from].join(' | '))
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      levels: linesOf(values['levels']).map((line): PriceRatingLevel => {
        const [name = '', text = '', from = ''] = splitLine(line);
        return { name, text, from: Number(from) };
      }),
    });
  }
}
