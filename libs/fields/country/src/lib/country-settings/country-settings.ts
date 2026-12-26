import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Chip } from '@marketplace/design-system/chip';
import { Combobox, ComboboxOption } from '@marketplace/design-system/combobox';
import { toggleItem } from '@marketplace/toolkit/collections';
import {
  countryOptions,
  CountryPipe,
  FieldSettings,
  UsageSettings,
} from '@marketplace/fields/shared';

/** Country in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-country-settings',
  imports: [Chip, Combobox, CountryPipe, TextPipe, UsageSettings],
  templateUrl: './country-settings.html',
  styleUrl: './country-settings.scss',
})
export class CountrySettings extends FieldSettings {
  private readonly texts = inject(Texts);

  protected readonly left = computed<ComboboxOption[]>(() => {
    const chosen = this.settings().options ?? [];
    return countryOptions(this.texts.language()).filter(
      ({ value }) => !chosen.includes(value),
    );
  });

  protected toggle(one: string): void {
    if (!one) return;
    const next = toggleItem(this.settings().options ?? [], one);
    this.choose(next);
  }
}
