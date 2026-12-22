import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  LatestInsightAlertsOptions,
  readLatestInsightAlertsOptions,
} from '../latest-insight-alerts-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'count',
      label: 'How many at most',
      type: 'number',
      min: 1,
      max: 24,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Latest insight alerts”. */
@Component({
  selector: 'insights-latest-insight-alerts-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class LatestInsightAlertsSettings {
  readonly options = input<Partial<LatestInsightAlertsOptions>>({});
  readonly optionsChange = output<Partial<LatestInsightAlertsOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readLatestInsightAlertsOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
