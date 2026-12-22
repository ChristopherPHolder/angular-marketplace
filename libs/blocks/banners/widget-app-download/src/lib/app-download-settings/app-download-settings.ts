import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  AppDownloadOptions,
  readAppDownloadOptions,
} from '../app-download-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Text below it', type: 'text' },
    { name: 'apple', label: 'Address of the app for iPhone', type: 'text' },
    { name: 'android', label: 'Address of the app for Android', type: 'text' },
    { name: 'code', label: 'Address in the code to scan', type: 'text' },
  ],
};

/** The studio's form for “App download”. */
@Component({
  selector: 'blocks-app-download-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class AppDownloadSettings {
  readonly options = input<Partial<AppDownloadOptions>>({});
  readonly optionsChange = output<Partial<AppDownloadOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readAppDownloadOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
