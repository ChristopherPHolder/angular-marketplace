import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  ModuleStatusOptions,
  readModuleStatusOptions,
} from '../module-status-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'shows',
      label: 'What it shows',
      type: 'choice',
      options: toOptions(['what changes', 'what is off']),
    },
  ],
};

/** The studio's form for “Module status”. */
@Component({
  selector: 'studio-module-status-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ModuleStatusSettings {
  readonly options = input<Partial<ModuleStatusOptions>>({});
  readonly optionsChange = output<Partial<ModuleStatusOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readModuleStatusOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
