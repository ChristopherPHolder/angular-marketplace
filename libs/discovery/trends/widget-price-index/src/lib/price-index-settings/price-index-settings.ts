import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  PriceIndexOptions,
  PriceIndexPoint,
  readPriceIndexOptions,
} from '../price-index-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'rows',
      label: 'Months',
      type: 'long-text',
      help: 'One per line: label | value',
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
const splitLine = (line: string) => line.split('|').map((part) => part.trim());

/** The studio's form for “Price index”. */
@Component({
  selector: 'discovery-price-index-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class PriceIndexSettings {
  readonly options = input<Partial<PriceIndexOptions>>({});
  readonly optionsChange = output<Partial<PriceIndexOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readPriceIndexOptions(this.options());
    return {
      ...options,
      rows: options.rows
        .map((item) => [item.label, item.value].join(' | '))
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      rows: linesOf(values['rows']).map((line): PriceIndexPoint => {
        const [label = '', value = ''] = splitLine(line);
        return { label, value: Number(value) };
      }),
    });
  }
}
