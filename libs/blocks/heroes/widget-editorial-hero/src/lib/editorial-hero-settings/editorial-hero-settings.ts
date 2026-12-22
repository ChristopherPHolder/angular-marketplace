import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import {
  EditorialHeroOptions,
  readEditorialHeroOptions,
} from '../editorial-hero-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'topic',
      label: 'Only about this topic, or empty for all',
      type: 'text',
    },
    {
      name: 'masthead',
      label: 'Name at the top of the magazine',
      type: 'text',
    },
    {
      name: 'whenEmpty',
      label: 'When there is nothing to show',
      type: 'choice',
      options: toOptions(['hide', 'say']),
    },
  ],
};

/** The studio's form for “Editorial hero”. */
@Component({
  selector: 'blocks-editorial-hero-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class EditorialHeroSettings {
  readonly options = input<Partial<EditorialHeroOptions>>({});
  readonly optionsChange = output<Partial<EditorialHeroOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readEditorialHeroOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
