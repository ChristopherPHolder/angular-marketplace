import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import { GalleryOptions, readGalleryOptions } from '../gallery-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'ratio',
      label: 'Shape of the pictures',
      type: 'choice',
      options: toOptions(['4 / 3', '1', '16 / 9', '3 / 4']),
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Gallery”. */
@Component({
  selector: 'listing-gallery-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class GallerySettings {
  readonly options = input<Partial<GalleryOptions>>({});
  readonly optionsChange = output<Partial<GalleryOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readGalleryOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
