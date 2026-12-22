import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  BestSellersOptions,
  readBestSellersOptions,
} from '../best-sellers-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'period',
      label: 'Which days',
      type: 'choice',
      options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
    },
    {
      name: 'count',
      label: 'How many of them',
      type: 'number',
      min: 1,
      max: 20,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Best sellers”. */
@Component({
  selector: 'insights-best-sellers-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class BestSellersSettings {
  readonly options = input<Partial<BestSellersOptions>>({});
  readonly optionsChange = output<Partial<BestSellersOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readBestSellersOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
