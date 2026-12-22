import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { NoResultsOptions, readNoResultsOptions } from '../no-results-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'What it says', type: 'text' },
  ],
};

/** The studio's form for “No results”. */
@Component({
  selector: 'search-no-results-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class NoResultsSettings {
  readonly options = input<Partial<NoResultsOptions>>({});
  readonly optionsChange = output<Partial<NoResultsOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readNoResultsOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
