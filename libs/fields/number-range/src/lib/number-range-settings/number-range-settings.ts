import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { FieldSettings, UsageSettings } from '@marketplace/fields/shared';

/** Number range in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-number-range-settings',
  imports: [FormField, Input, TextPipe, UsageSettings],
  templateUrl: './number-range-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class NumberRangeSettings extends FieldSettings {}
