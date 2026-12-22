import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  SearchHeroOptions,
  readSearchHeroOptions,
} from '../search-hero-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Text below it', type: 'text' },
    {
      name: 'placeholder',
      label: 'What the field says while it is empty',
      type: 'text',
    },
    {
      name: 'count',
      label: 'How many categories',
      type: 'number',
      min: 3,
      max: 12,
    },
  ],
};

/** The studio's form for “Search hero”. */
@Component({
  selector: 'blocks-search-hero-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class SearchHeroSettings {
  readonly options = input<Partial<SearchHeroOptions>>({});
  readonly optionsChange = output<Partial<SearchHeroOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readSearchHeroOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
