import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import { EventHeroOptions, readEventHeroOptions } from '../event-hero-options';

const SCHEMA: FormSchema = {
  fields: [
    { name: 'label', label: 'Text of the button', type: 'text' },
    {
      name: 'count',
      label: 'How many in the line-up',
      type: 'number',
      min: 3,
      max: 12,
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Event hero”. */
@Component({
  selector: 'blocks-event-hero-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class EventHeroSettings {
  readonly options = input<Partial<EventHeroOptions>>({});
  readonly optionsChange = output<Partial<EventHeroOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readEventHeroOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
