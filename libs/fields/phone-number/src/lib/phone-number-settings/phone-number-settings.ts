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
import { FormField } from '@marketplace/design-system/form-field';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { Switch } from '@marketplace/design-system/switch';
import { phoneCountries } from '../phone-number';

/** Phone number in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-phone-number-settings',
  imports: [FormField, Select, Switch, TextPipe],
  templateUrl: './phone-number-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class PhoneNumberSettings {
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
