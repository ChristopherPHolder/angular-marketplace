import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Switch } from '@marketplace/design-system/switch';
import { readMeasurementOptions } from '../measurement';

/** Measurement in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-measurement-settings',
  imports: [FormField, Input, Switch, TextPipe],
  templateUrl: './measurement-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class MeasurementSettings {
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

  protected readonly Infinity = Infinity;
  protected readonly options = computed(() =>
    readMeasurementOptions(this.settings().settings),
  );

  protected numberIn(text: string): number | undefined {
    return text ? Number(text) : undefined;
  }

  protected change(changes: Partial<AttributeDefinition>): void {
    this.settings.update((settings) => ({ ...settings, ...changes }));
    this.valueChange.emit(this.settings());
  }

  /** For what only this type of field knows. */
  protected setOwn(changes: Options): void {
    this.change({ settings: { ...this.settings().settings, ...changes } });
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
