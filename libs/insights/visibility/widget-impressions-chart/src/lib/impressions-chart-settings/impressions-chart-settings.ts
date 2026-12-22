import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  ImpressionsChartOptions,
  readImpressionsChartOptions,
} from '../impressions-chart-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'metric',
      label: 'Which number',
      type: 'choice',
      options: toOptions(['impressions', 'position', 'click-rate']),
    },
    {
      name: 'period',
      label: 'Which days',
      type: 'choice',
      options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
    },
  ],
};

/** The studio's form for “Impressions chart”. */
@Component({
  selector: 'insights-impressions-chart-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ImpressionsChartSettings {
  readonly options = input<Partial<ImpressionsChartOptions>>({});
  readonly optionsChange = output<Partial<ImpressionsChartOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readImpressionsChartOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
