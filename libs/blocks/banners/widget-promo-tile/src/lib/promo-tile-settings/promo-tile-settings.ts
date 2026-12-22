import { Component, computed, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FormSchema,
  FormValues,
  toOptions,
} from '@marketplace/core/forms/util';
import { PromoTileOptions, readPromoTileOptions } from '../promo-tile-options';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'count',
      label: 'How many in the stack',
      type: 'number',
      min: 2,
      max: 6,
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

/** The studio's form for “Promo tile”. */
@Component({
  selector: 'blocks-promo-tile-settings',
  imports: [SchemaForm],
  template: `<core-schema-form
    [schema]="schema"
    [value]="values()"
    submitLabel="Use these settings"
    (submitted)="save($event)"
  />`,
})
export class PromoTileSettings {
  readonly options = input<Partial<PromoTileOptions>>({});
  readonly optionsChange = output<Partial<PromoTileOptions>>();

  protected readonly schema = SCHEMA;
  protected readonly values = computed(
    (): FormValues => ({ ...readPromoTileOptions(this.options()) }),
  );

  protected save(values: FormValues): void {
    this.optionsChange.emit(values);
  }
}
