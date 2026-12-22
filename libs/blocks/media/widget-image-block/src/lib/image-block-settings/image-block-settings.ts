import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  ImageBlockOptions,
  ImageBlockPicture,
  readImageBlockOptions,
} from '../image-block-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'pictures',
      label: 'Picture',
      type: 'long-text',
      help: 'One per line: address | shows',
    },
    { name: 'caption', label: 'Line below it', type: 'text' },
    { name: 'link', label: 'Where a click leads', type: 'text' },
    {
      name: 'shape',
      label: 'Shape',
      type: 'choice',
      options: toOptions(['as it is', 'wide', 'square', 'tall']),
    },
  ],
};

const linesOf = (value: unknown) =>
  String(value)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
const splitLine = (line: string) => line.split('|').map((part) => part.trim());

/** The studio's form for “Image block”. */
@Component({
  selector: 'blocks-image-block-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class ImageBlockSettings {
  readonly options = input<Partial<ImageBlockOptions>>({});
  readonly optionsChange = output<Partial<ImageBlockOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readImageBlockOptions(this.options());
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
      pictures: linesOf(values['pictures']).map((line): ImageBlockPicture => {
        const [address = '', shows = ''] = splitLine(line);
        return { address, shows };
      }),
    });
  }
}
