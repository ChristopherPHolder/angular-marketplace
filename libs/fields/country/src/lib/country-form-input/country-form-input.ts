import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Combobox, ComboboxOption } from '@marketplace/design-system/combobox';
import { countryOptions, readCountryCode } from '@marketplace/fields/shared';

/** Country in the sell form. */
@Component({
  selector: 'field-country-form-input',
  imports: [Combobox, TextPipe],
  template: `
    <ds-combobox
      [label]="attribute().label | text"
      [placeholder]="'Type to find a country' | text"
      [emptyLabel]="'No country has this name' | text"
      [clearLabel]="'Clear' | text"
      [required]="attribute().required ?? false"
      [options]="options()"
      [value]="value() ?? ''"
      (valueChange)="valueChange.emit($event || undefined)"
    />
  `,
})
export class CountryFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readCountryCode,
  });
  readonly valueChange = output<string | undefined>();

  private readonly texts = inject(Texts);

  protected readonly options = computed<ComboboxOption[]>(() =>
    countryOptions(this.texts.language(), this.attribute().options),
  );
}
