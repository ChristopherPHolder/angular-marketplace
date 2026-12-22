import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { SearchBarOptions, readSearchBarOptions } from '../search-bar-options';

const SCHEMA: FormSchema = {
  fields: [{ name: 'placeholder', label: 'Text in the field', type: 'text' }],
};

/** The studio's form for “Search bar”. */
@Component({
  selector: 'search-search-bar-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class SearchBarSettings {
  readonly options = input<Partial<SearchBarOptions>>({});
  readonly optionsChange = output<Partial<SearchBarOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readSearchBarOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
