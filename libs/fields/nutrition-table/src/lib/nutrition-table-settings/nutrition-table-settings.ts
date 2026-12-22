import { Component, input, linkedSignal, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';

/** Nutrition table in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-nutrition-table-settings',
  imports: [Switch, TextPipe],
  template: `
    <ds-switch
      labelFirst
      [checked]="settings().required ?? false"
      (checkedChange)="change({ required: $event })"
    >
      {{ 'Sellers have to fill it in' | text }}
    </ds-switch>
    <ds-switch
      labelFirst
      [checked]="settings().onCard ?? false"
      (checkedChange)="change({ onCard: $event })"
    >
      {{ 'Show it on cards' | text }}
    </ds-switch>
    <ds-switch
      labelFirst
      [checked]="!!settings().filter"
      (checkedChange)="change({ filter: $event ? 'yes-no' : undefined })"
    >
      {{ 'Let people filter by it' | text }}
    </ds-switch>
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class NutritionTableSettings {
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
