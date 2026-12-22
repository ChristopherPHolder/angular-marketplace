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
import { Chip } from '@marketplace/design-system/chip';
import { Combobox, ComboboxOption } from '@marketplace/design-system/combobox';
import { Switch } from '@marketplace/design-system/switch';
import { toggleItem } from '@marketplace/toolkit/collections';
import { countryOptions } from '../country';
import { CountryPipe } from '../country-pipe';

/** Country in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-country-settings',
  imports: [Chip, Combobox, CountryPipe, Switch, TextPipe],
  templateUrl: './country-settings.html',
  styleUrl: './country-settings.scss',
})
export class CountrySettings {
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

  protected readonly left = computed<ComboboxOption[]>(() => {
    const chosen = this.settings().options ?? [];
    return countryOptions(this.texts.language()).filter(
      ({ value }) => !chosen.includes(value),
    );
  });

  protected toggle(one: string): void {
    if (!one) return;
    const next = toggleItem(this.settings().options ?? [], one);
    this.change({ options: next.length ? next : undefined });
  }

  protected change(changes: Partial<AttributeDefinition>): void {
    this.settings.update((settings) => ({ ...settings, ...changes }));
    this.valueChange.emit(this.settings());
  }
}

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
