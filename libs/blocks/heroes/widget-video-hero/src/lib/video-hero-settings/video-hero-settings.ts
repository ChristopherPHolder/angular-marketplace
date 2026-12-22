import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  VideoHeroOptions,
  VideoHeroPicture,
  readVideoHeroOptions,
} from '../video-hero-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Text below it', type: 'text' },
    { name: 'label', label: 'Text of the button', type: 'text' },
    { name: 'link', label: 'Where the button leads', type: 'text' },
    { name: 'video', label: 'Address of the video', type: 'text' },
    {
      name: 'lines',
      label: 'Lines that take turns with the title',
      type: 'long-text',
      help: 'One per line',
    },
    {
      name: 'pictures',
      label: 'Picture',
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

/** The studio's form for “Video hero”. */
@Component({
  selector: 'blocks-video-hero-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class VideoHeroSettings {
  readonly options = input<Partial<VideoHeroOptions>>({});
  readonly optionsChange = output<Partial<VideoHeroOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readVideoHeroOptions(this.options());
    return {
      ...options,
      lines: options.lines.join('\n'),
      pictures: options.pictures
        .map((item) => [item.address, item.shows].join(' | '))
        .join('\n'),
    };
  });

  protected save(values: FormValues): void {
    this.optionsChange.emit({
      ...values,
      lines: linesOf(values['lines']),
      pictures: linesOf(values['pictures']).map((line): VideoHeroPicture => {
        const [address = '', shows = ''] = splitLine(line);
        return { address, shows };
      }),
    });
  }
}
