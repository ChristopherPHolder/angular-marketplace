import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { FormField } from '@marketplace/design-system/form-field';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { Switch } from '@marketplace/design-system/switch';
import { toggleItem } from '@marketplace/toolkit/collections';
import { PERIODS, Period } from '../recurring-price';

/** Recurring price in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-recurring-price-settings',
  imports: [Checkbox, FormField, Select, Switch, TextPipe],
  templateUrl: './recurring-price-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }

    fieldset {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      border: 0;
    }
    legend {
      padding: 0;
      font-weight: 600;
    }
  `,
})
export class RecurringPriceSettings {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Partial<AttributeDefinition>, unknown>(
    {},
    { transform: readDraft },
  );
  readonly valueChange = output<AttributeDefinition>();

  private readonly texts = inject(Texts);

  /** The attribute with what was changed here. `value` can hold a version that isn't saved yet. */
  protected readonly settings = linkedSignal<AttributeDefinition>(() => ({
    ...this.attribute(),
    ...this.value(),
  }));

  protected readonly periods = PERIODS;
  protected readonly allowed = computed<readonly string[]>(() => {
    const { options } = this.settings();
    return options?.length ? options : PERIODS;
  });

  protected readonly currencies = computed<SelectOption[]>(() => {
    const names = new Intl.DisplayNames(this.texts.language(), {
      type: 'currency',
    });
    return CURRENCIES.map((code) => ({
      value: code,
      label: `${names.of(code)} (${code})`,
    }));
  });

  protected toggle(period: Period): void {
    this.change({ options: toggleItem(this.allowed(), period) });
  }

  protected change(changes: Partial<AttributeDefinition>): void {
    this.settings.update((settings) => ({ ...settings, ...changes }));
    this.valueChange.emit(this.settings());
  }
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

/** Anything but an attribute isn't a version of the settings. */
function readDraft(value: unknown): Partial<AttributeDefinition> {
  const isAttribute =
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    'label' in value &&
    'type' in value;
  return isAttribute ? (value as Partial<AttributeDefinition>) : {};
}
