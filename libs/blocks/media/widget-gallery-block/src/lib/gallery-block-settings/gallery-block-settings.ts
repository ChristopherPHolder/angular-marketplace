import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  GalleryBlockOptions,
  GalleryBlockPicture,
  readGalleryBlockOptions,
} from '../gallery-block-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    {
      name: 'pictures',
      label: 'Pictures',
      type: 'long-text',
      help: 'One per line: address | shows',
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
const splitLine = (line: string) => line.split('|').map((part) => part.trim());

/** The studio's form for “Gallery block”. */
@Component({
  selector: 'blocks-gallery-block-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class GalleryBlockSettings {
  readonly options = input<Partial<GalleryBlockOptions>>({});
  readonly optionsChange = output<Partial<GalleryBlockOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readGalleryBlockOptions(this.options());
    return {
      ...options,
      pictures: options.pictures
        .map((item) => [item.address, item.shows].join(' | '))
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      pictures: linesOf(values['pictures']).map((line): GalleryBlockPicture => {
        const [address = '', shows = ''] = splitLine(line);
        return { address, shows };
      }),
    });
  }
}
