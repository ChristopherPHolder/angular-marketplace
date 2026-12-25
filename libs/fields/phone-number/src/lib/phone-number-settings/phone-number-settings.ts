import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { FieldSettings, UsageSettings } from '@marketplace/fields/shared';
import { phoneCountries } from '../phone-number';

/** Phone number in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-phone-number-settings',
  imports: [FormField, Select, TextPipe, UsageSettings],
  templateUrl: './phone-number-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class PhoneNumberSettings extends FieldSettings {
  private readonly texts = inject(Texts);

  protected readonly countries = computed<SelectOption[]>(() =>
    phoneCountries(this.texts.language()).map(({ code, name }) => ({
      value: code,
      label: name,
    })),
  );

  protected startWith(country: string): void {
    const all = this.countries().map(({ value }) => value);
    this.change({ options: [...new Set([country, ...all])] });
  }
}
