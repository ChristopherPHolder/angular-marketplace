import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { FieldSettings, UsageSettings } from '@marketplace/fields/shared';

/** Duration in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-duration-settings',
  imports: [FormField, Select, TextPipe, UsageSettings],
  templateUrl: './duration-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class DurationSettings extends FieldSettings {
  protected readonly units: readonly SelectOption[] = [
    { value: 'min', label: 'Minutes' },
    { value: 'h', label: 'Hours' },
    { value: 'day', label: 'Days' },
    { value: 'week', label: 'Weeks' },
    { value: 'month', label: 'Months' },
    { value: 'year', label: 'Years' },
  ];
}
