import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { FieldSettings, UsageSettings } from '@marketplace/fields/shared';
import { DIMENSION_UNITS } from '../dimensions';

/** Dimensions in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-dimensions-settings',
  imports: [FormField, Select, TextPipe, UsageSettings],
  templateUrl: './dimensions-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class DimensionsSettings extends FieldSettings {
  protected readonly units: readonly SelectOption[] = DIMENSION_UNITS.map(
    (unit) => ({ value: unit, label: unit }),
  );
}
