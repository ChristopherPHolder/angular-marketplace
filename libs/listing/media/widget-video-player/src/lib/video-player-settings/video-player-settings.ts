import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  VideoPlayerOptions,
  readVideoPlayerOptions,
} from '../video-player-options';

const SCHEMA: FormSchema = {
  fields: [{ name: 'title', label: 'Heading', type: 'text' }],
};

/** The studio's form for “Video player”. */
@Component({
  selector: 'listing-video-player-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class VideoPlayerSettings {
  readonly options = input<Partial<VideoPlayerOptions>>({});
  readonly optionsChange = output<Partial<VideoPlayerOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readVideoPlayerOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
