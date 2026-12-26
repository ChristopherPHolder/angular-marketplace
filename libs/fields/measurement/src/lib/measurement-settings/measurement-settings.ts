import { Component, computed } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Switch } from '@marketplace/design-system/switch';
import { FieldSettings, UsageSettings } from '@marketplace/fields/shared';
import { readMeasurementOptions } from '../measurement';

/** Measurement in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-measurement-settings',
  imports: [FormField, Input, Switch, TextPipe, UsageSettings],
  templateUrl: './measurement-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class MeasurementSettings extends FieldSettings {
  protected readonly Infinity = Infinity;
  protected readonly options = computed(() =>
    readMeasurementOptions(this.settings().settings),
  );

  protected numberIn(text: string): number | undefined {
    return text ? Number(text) : undefined;
  }
}
