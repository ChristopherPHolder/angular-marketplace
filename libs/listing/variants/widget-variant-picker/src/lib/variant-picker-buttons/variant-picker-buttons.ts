import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { ListingVariant } from '@marketplace/entities/listing/model';
import {
  Picked,
  VariantOption,
  VariantPicker,
} from '@marketplace/interactions/picking-a-variant';
import { VariantPickerOptions } from '../variant-picker-options';

/** Every value as a button, the quickest way for few of them. */
@Component({
  selector: 'listing-variant-picker-buttons',
  imports: [TextPipe, VariantOption, VariantPicker],
  template: `<div
    [interactionPickingVariant]="variants()"
    #picker="interactionPickingVariant"
    [picked]="picked()"
    (pickedChange)="chosen.emit($event)"
  >
    @for (option of picker.options(); track option.name) {
      <div class="option" role="group" [attr.aria-label]="option.name | text">
        <p>
          {{ option.name | text }}:
          <strong>{{ picked()[option.name] | text }}</strong>
        </p>
        <div class="values">
          @for (value of option.values; track value.value) {
            <button
              class="pill"
              [interactionVariantOption]="option.name"
              [value]="value.value"
            >
              {{ value.value | text }}
            </button>
          }
        </div>
      </div>
    }
  </div>`,
  styles: `
    .option {
      margin-block-end: calc(var(--space) * 4);
    }
    p {
      margin: 0 0 calc(var(--space) * 2);
    }
    .values {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    .pill {
      min-inline-size: 44px;
      min-block-size: 44px;
      padding-inline: calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .pill[aria-pressed='true'] {
      border-color: var(--color-primary);
      background: var(--color-primary);
      color: var(--color-on-primary);
    }
    [data-state='sold-out'] {
      border-style: dashed;
      color: var(--color-text-muted);
      text-decoration: line-through;
    }
  `,
})
export class VariantPickerButtons {
  readonly options = input.required<VariantPickerOptions>();
  readonly variants = input.required<readonly ListingVariant[]>();
  readonly picked = input.required<Picked>();
  readonly chosen = output<Picked>();
}
