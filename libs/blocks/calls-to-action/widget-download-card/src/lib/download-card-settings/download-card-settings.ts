import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  DownloadCardOptions,
  readDownloadCardOptions,
} from '../download-card-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Text below it', type: 'text' },
    { name: 'label', label: 'Text of the button', type: 'text' },
    { name: 'file', label: 'Address of the file', type: 'text' },
    { name: 'kind', label: 'Kind of file', type: 'text' },
    { name: 'size', label: 'How large it is', type: 'text' },
  ],
};

/** The studio's form for “Download card”. */
@Component({
  selector: 'blocks-download-card-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class DownloadCardSettings {
  readonly options = input<Partial<DownloadCardOptions>>({});
  readonly optionsChange = output<Partial<DownloadCardOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readDownloadCardOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
