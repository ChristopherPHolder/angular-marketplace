import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  ThemePreviewOptions,
  readThemePreviewOptions,
} from '../theme-preview-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'changes',
      label: 'What it shows',
      type: 'choice',
      options: toOptions(['only the theme', 'the whole draft']),
    },
  ],
};

/** The studio's form for “Theme preview”. */
@Component({
  selector: 'studio-theme-preview-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ThemePreviewSettings {
  readonly options = input<Partial<ThemePreviewOptions>>({});
  readonly optionsChange = output<Partial<ThemePreviewOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readThemePreviewOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
