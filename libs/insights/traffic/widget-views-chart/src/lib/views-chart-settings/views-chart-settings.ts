import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  ViewsChartOptions,
  readViewsChartOptions,
} from '../views-chart-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'metric',
      label: 'Which number',
      type: 'choice',
      options: toOptions(['views', 'visitors', 'time-on-page']),
    },
    {
      name: 'period',
      label: 'Which days',
      type: 'choice',
      options: toOptions(['last-7-days', 'last-30-days', 'last-90-days']),
    },
  ],
};

/** The studio's form for “Views chart”. */
@Component({
  selector: 'insights-views-chart-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ViewsChartSettings {
  readonly options = input<Partial<ViewsChartOptions>>({});
  readonly optionsChange = output<Partial<ViewsChartOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readViewsChartOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
