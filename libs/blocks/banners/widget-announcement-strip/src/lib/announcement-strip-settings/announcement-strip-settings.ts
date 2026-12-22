import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  AnnouncementStripOptions,
  readAnnouncementStripOptions,
} from '../announcement-strip-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'count',
      label: 'How many at most',
      type: 'number',
      min: 1,
      max: 10,
    },
    {
      name: 'seconds',
      label: 'Seconds for each',
      type: 'number',
      min: 3,
      max: 30,
    },
    { name: 'label', label: 'Text of the button', type: 'text' },
    { name: 'link', label: 'Where the button leads', type: 'text' },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Announcement strip”. */
@Component({
  selector: 'blocks-announcement-strip-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class AnnouncementStripSettings {
  readonly options = input<Partial<AnnouncementStripOptions>>({});
  readonly optionsChange = output<Partial<AnnouncementStripOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readAnnouncementStripOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
