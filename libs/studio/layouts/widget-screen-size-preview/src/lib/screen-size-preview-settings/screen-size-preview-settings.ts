import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  ScreenSizePreviewOptions,
  readScreenSizePreviewOptions,
} from '../screen-size-preview-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'startWith',
      label: 'Open first',
      type: 'choice',
      options: toOptions(['phone', 'desktop']),
    },
  ],
};

/** The studio's form for “Screen size preview”. */
@Component({
  selector: 'studio-screen-size-preview-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ScreenSizePreviewSettings {
  readonly options = input<Partial<ScreenSizePreviewOptions>>({});
  readonly optionsChange = output<Partial<ScreenSizePreviewOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readScreenSizePreviewOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
