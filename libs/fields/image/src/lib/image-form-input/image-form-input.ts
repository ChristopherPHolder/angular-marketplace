import { Component, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Image } from '@marketplace/design-system/image';
import { Input } from '@marketplace/design-system/input';
import { ChosenFile, FileChoice, previewOf } from '@marketplace/fields/shared';
import { ImageValue, readImage } from '../image';

/** Image in the sell form. */
@Component({
  selector: 'field-image-form-input',
  imports: [ChosenFile, FileChoice, FormField, Image, Input, TextPipe],
  templateUrl: './image-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 3);
    }

    ds-image {
      flex: 1 1 10em;
      max-inline-size: 16em;
    }
  `,
})
export class ImageFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<ImageValue | undefined, unknown>(undefined, {
    transform: readImage,
  });
  readonly valueChange = output<ImageValue | undefined>();

  protected readonly maxSize = 10 * 1_000_000;

  protected choose(file: File): void {
    this.valueChange.emit({ url: '', alt: this.value()?.alt ?? '', file });
  }

  protected readonly preview = previewOf(() => this.value()?.file);
}
