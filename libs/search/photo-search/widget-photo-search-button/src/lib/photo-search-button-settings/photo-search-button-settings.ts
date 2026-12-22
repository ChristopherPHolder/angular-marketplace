import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  PhotoSearchButtonOptions,
  readPhotoSearchButtonOptions,
} from '../photo-search-button-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Why one would', type: 'text' },
  ],
};

/** The studio's form for “Photo search button”. */
@Component({
  selector: 'search-photo-search-button-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class PhotoSearchButtonSettings {
  readonly options = input<Partial<PhotoSearchButtonOptions>>({});
  readonly optionsChange = output<Partial<PhotoSearchButtonOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readPhotoSearchButtonOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
