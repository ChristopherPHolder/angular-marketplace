import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { ListingVariant } from '@marketplace/entities/listing/model';
import {
  Picked,
  VariantOption,
  VariantPicker,
} from '@marketplace/interactions/picking-a-variant';
import { VariantPickerOptions } from '../variant-picker-options';

/** Round colours to press, and buttons for everything without a colour. */
@Component({
  selector: 'listing-variant-picker-swatches',
  imports: [TextPipe, VariantOption, VariantPicker],
  templateUrl: './variant-picker-swatches.html',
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
    .swatch {
      inline-size: 44px;
      block-size: 44px;
      border: 3px solid var(--color-surface);
      border-radius: 50%;
      box-shadow: 0 0 0 1px var(--color-border);
      cursor: pointer;
    }
    .swatch[data-state='sold-out'] {
      opacity: 0.55;
    }
    .swatch[aria-pressed='true'] {
      box-shadow: 0 0 0 2px var(--color-primary);
    }
  `,
})
export class VariantPickerSwatches {
  readonly options = input.required<VariantPickerOptions>();
  readonly variants = input.required<readonly ListingVariant[]>();
  readonly picked = input.required<Picked>();
  readonly chosen = output<Picked>();

  protected readonly colors = computed(
    (): Readonly<Record<string, string>> =>
      Object.assign({}, ...this.variants().map(({ colors }) => colors)),
  );
}
