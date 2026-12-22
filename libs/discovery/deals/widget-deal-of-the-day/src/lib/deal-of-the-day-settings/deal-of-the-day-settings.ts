import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  DealOfTheDayOptions,
  readDealOfTheDayOptions,
} from '../deal-of-the-day-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Deal of the day”. */
@Component({
  selector: 'discovery-deal-of-the-day-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class DealOfTheDaySettings {
  readonly options = input<Partial<DealOfTheDayOptions>>({});
  readonly optionsChange = output<Partial<DealOfTheDayOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readDealOfTheDayOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
