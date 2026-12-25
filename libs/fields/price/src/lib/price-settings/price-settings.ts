import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { Switch } from '@marketplace/design-system/switch';
import {
  FieldSettings,
  OptionsSetting,
  UsageSettings,
} from '@marketplace/fields/shared';
import { readPriceOptions } from '../price';

/** Price in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-price-settings',
  imports: [FormField, OptionsSetting, Select, Switch, TextPipe, UsageSettings],
  templateUrl: './price-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class PriceSettings extends FieldSettings {
  private readonly texts = inject(Texts);

  protected readonly options = computed(() =>
    readPriceOptions(this.settings().settings),
  );
  protected readonly currencies = computed<SelectOption[]>(() => {
    const names = new Intl.DisplayNames(this.texts.language(), {
      type: 'currency',
    });
    return CURRENCIES.map((code) => ({
      value: code,
      label: `${names.of(code)} (${code})`,
    }));
  });
}

const CURRENCIES = [
  'EUR',
  'USD',
  'GBP',
  'CHF',
  'SEK',
  'NOK',
  'DKK',
  'PLN',
  'CZK',
  'CAD',
  'AUD',
  'JPY',
];
