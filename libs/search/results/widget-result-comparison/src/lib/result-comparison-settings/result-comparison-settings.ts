import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  ResultComparisonOptions,
  readResultComparisonOptions,
} from '../result-comparison-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'count',
      label: 'How many to compare',
      type: 'number',
      min: 2,
      max: 5,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Result comparison”. */
@Component({
  selector: 'search-result-comparison-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ResultComparisonSettings {
  readonly options = input<Partial<ResultComparisonOptions>>({});
  readonly optionsChange = output<Partial<ResultComparisonOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readResultComparisonOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
