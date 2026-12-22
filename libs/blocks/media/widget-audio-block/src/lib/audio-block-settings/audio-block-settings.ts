import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  AudioBlockOptions,
  AudioBlockPicture,
  readAudioBlockOptions,
} from '../audio-block-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'title', label: 'Heading', type: 'text' },
    { name: 'text', label: 'Text below it', type: 'text' },
    { name: 'audio', label: 'Address of the sound', type: 'text' },
    {
      name: 'transcript',
      label: 'Where one can read it instead',
      type: 'text',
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

/** The studio's form for “Audio block”. */
@Component({
  selector: 'blocks-audio-block-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class AudioBlockSettings {
  readonly options = input<Partial<AudioBlockOptions>>({});
  readonly optionsChange = output<Partial<AudioBlockOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed((): FormValues => {
    const options = readAudioBlockOptions(this.options());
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
      pictures: linesOf(values['pictures']).map((line): AudioBlockPicture => {
        const [address = '', shows = ''] = splitLine(line);
        return { address, shows };
      }),
    });
  }
}
