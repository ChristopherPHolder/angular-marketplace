import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  AvailabilityCalendarOptions,
  readAvailabilityCalendarOptions,
} from '../availability-calendar-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'attribute',
      label: 'Attribute that holds the taken days',
      type: 'text',
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Availability calendar”. */
@Component({
  selector: 'listing-availability-calendar-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class AvailabilityCalendarSettings {
  readonly options = input<Partial<AvailabilityCalendarOptions>>({});
  readonly optionsChange = output<Partial<AvailabilityCalendarOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readAvailabilityCalendarOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
