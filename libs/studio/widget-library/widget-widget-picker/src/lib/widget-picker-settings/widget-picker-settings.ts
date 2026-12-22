import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  WidgetPickerOptions,
  readWidgetPickerOptions,
} from '../widget-picker-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'shows',
      label: 'What it shows',
      type: 'choice',
      options: toOptions(['every widget', 'widgets on no page yet']),
    },
  ],
};

/** The studio's form for “Widget picker”. */
@Component({
  selector: 'studio-widget-picker-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class WidgetPickerSettings {
  readonly options = input<Partial<WidgetPickerOptions>>({});
  readonly optionsChange = output<Partial<WidgetPickerOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readWidgetPickerOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
