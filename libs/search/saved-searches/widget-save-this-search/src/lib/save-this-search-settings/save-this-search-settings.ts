import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  SaveThisSearchOptions,
  readSaveThisSearchOptions,
} from '../save-this-search-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Why one would', type: 'text' },
  ],
};

/** The studio's form for “Save this search”. */
@Component({
  selector: 'search-save-this-search-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class SaveThisSearchSettings {
  readonly options = input<Partial<SaveThisSearchOptions>>({});
  readonly optionsChange = output<Partial<SaveThisSearchOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readSaveThisSearchOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
