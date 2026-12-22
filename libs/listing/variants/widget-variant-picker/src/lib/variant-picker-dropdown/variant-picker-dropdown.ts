import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Select } from '@marketplace/design-system/select';
import {
  Picked,
  VariantPicker,
} from '@marketplace/interactions/picking-a-variant';
import { VariantPickerOptions } from '../variant-picker-options';
import { VariantPickerVariant } from '../variant-picker-variant';

/** A list for each option, for many versions in little room. */
@Component({
  selector: 'listing-variant-picker-dropdown',
  imports: [Select, TextPipe, VariantPicker],
  template: `<div
    [interactionPickingVariant]="variants()"
    #picker="interactionPickingVariant"
    [picked]="picked()"
    (pickedChange)="chosen.emit($event)"
  >
    @for (option of picker.options(); track option.name) {
      <label>
        {{ option.name | text }}
        <select
          dsSelect
          [value]="picked()[option.name]"
          (valueChange)="picker.pick(option.name, $event)"
        >
          @for (value of option.values; track value.value) {
            <option [value]="value.value">
              {{ value.value | text
              }}{{ (value.state === 'sold-out' ? ' – sold out' : '') | text }}
            </option>
          }
        </select>
      </label>
    }
  </div>`,
  styles: `
    label {
      display: grid;
      gap: var(--space);
      max-inline-size: 20rem;
      margin-block-end: calc(var(--space) * 3);
      font-weight: 600;
    }
  `,
})
export class VariantPickerDropdown {
  readonly options = input.required<VariantPickerOptions>();
  readonly variants = input.required<readonly VariantPickerVariant[]>();
  readonly picked = input.required<Picked>();
  readonly chosen = output<Picked>();
}
