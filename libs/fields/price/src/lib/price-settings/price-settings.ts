import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { Switch } from '@marketplace/design-system/switch';
import { TagInput } from '@marketplace/design-system/tag-input';
import { readPriceOptions } from '../price';

/** Price in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-price-settings',
  imports: [FormField, Select, Switch, TagInput, TextPipe],
  templateUrl: './price-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class PriceSettings {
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

  protected change(changes: Partial<AttributeDefinition>): void {
    this.settings.update((settings) => ({ ...settings, ...changes }));
    this.valueChange.emit(this.settings());
  }

  /** For what only this type of field knows. */
  protected setOwn(changes: Options): void {
    this.change({ settings: { ...this.settings().settings, ...changes } });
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
