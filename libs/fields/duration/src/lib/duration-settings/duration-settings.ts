import { Component, input, linkedSignal, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { Switch } from '@marketplace/design-system/switch';

/** Duration in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-duration-settings',
  imports: [FormField, Select, Switch, TextPipe],
  templateUrl: './duration-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class DurationSettings {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Partial<AttributeDefinition>, unknown>(
    {},
    { transform: readDraft },
  );
  readonly valueChange = output<AttributeDefinition>();

  /** The attribute with what was changed here. `value` can hold a version that isn't saved yet. */
  protected readonly settings = linkedSignal<AttributeDefinition>(() => ({
    ...this.attribute(),
    ...this.value(),
  }));

  protected readonly units: readonly SelectOption[] = [
    { value: 'min', label: 'Minutes' },
    { value: 'h', label: 'Hours' },
    { value: 'day', label: 'Days' },
    { value: 'week', label: 'Weeks' },
    { value: 'month', label: 'Months' },
    { value: 'year', label: 'Years' },
  ];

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
