import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  LayoutPreviewOptions,
  readLayoutPreviewOptions,
} from '../layout-preview-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'changes',
      label: 'What it shows',
      type: 'choice',
      options: toOptions(['only layouts', 'the whole draft']),
    },
  ],
};

/** The studio's form for “Layout preview”. */
@Component({
  selector: 'studio-layout-preview-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class LayoutPreviewSettings {
  readonly options = input<Partial<LayoutPreviewOptions>>({});
  readonly optionsChange = output<Partial<LayoutPreviewOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readLayoutPreviewOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
