import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { ListingVariant } from '@marketplace/entities/listing/model';
import {
  Picked,
  VariantOption,
  VariantPicker,
} from '@marketplace/interactions/picking-a-variant';
import { VariantPickerOptions } from '../variant-picker-options';

/** What the first option changes as pictures, everything else as buttons. */
@Component({
  selector: 'listing-variant-picker-images',
  imports: [MediaImage, TextPipe, VariantOption, VariantPicker],
  templateUrl: './variant-picker-images.html',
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
    .picture {
      inline-size: 5.5rem;
      padding: 0;
      overflow: hidden;
      border: 2px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      color: inherit;
      font: 0.8125rem var(--font-body);
      cursor: pointer;
    }
    [data-state='sold-out'] {
      border-style: dashed;
      color: var(--color-text-muted);
      text-decoration: line-through;

      core-media-image {
        opacity: 0.55;
      }
    }
    .picture[aria-pressed='true'] {
      border-color: var(--color-primary);
    }
    .picture span {
      display: block;
      padding: var(--space);
    }
  `,
})
export class VariantPickerImages {
  readonly options = input.required<VariantPickerOptions>();
  readonly variants = input.required<readonly ListingVariant[]>();
  readonly picked = input.required<Picked>();
  readonly pictures = input.required<readonly Picture[]>();
  readonly chosen = output<Picked>();

  /** Only the first option has pictures: a size looks like every other. */
  protected pictureOf(name: string, value: string): Picture | undefined {
    const variants = this.variants();
    const [first] = Object.keys(variants[0].options);
    const image = variants.find(
      ({ options }) => options[name] === value,
    )?.image;
    return name === first && image !== undefined
      ? this.pictures()[image]
      : undefined;
  }
}
