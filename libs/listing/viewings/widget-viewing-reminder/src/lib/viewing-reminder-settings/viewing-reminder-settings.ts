import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  ViewingReminderOptions,
  readViewingReminderOptions,
} from '../viewing-reminder-options';

const SCHEMA: FormSchema = {
  fields: [{ name: 'title', label: 'Heading', type: 'text' }],
};

/** The studio's form for “Viewing reminder”. */
@Component({
  selector: 'listing-viewing-reminder-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ViewingReminderSettings {
  readonly options = input<Partial<ViewingReminderOptions>>({});
  readonly optionsChange = output<Partial<ViewingReminderOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readViewingReminderOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
