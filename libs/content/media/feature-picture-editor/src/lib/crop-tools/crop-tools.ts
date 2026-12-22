import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Slider } from '@marketplace/design-system/slider';
import {
  MOST_STRAIGHTENING,
  PICTURE_SHAPES,
  PictureShape,
  UNTOUCHED,
  cropTo,
  cutSize,
  mirror,
  turnRight,
} from '@marketplace/content/media/util';
import { PictureEditing } from '../picture-editing';

/** Which part stays, and which way up it is. */
@Component({
  selector: 'content-crop-tools',
  imports: [Button, FormField, Icon, Slider, TextPipe],
  template: `
    <div class="shapes" role="group" [attr.aria-label]="'Shape' | text">
      <button
        type="button"
        [attr.aria-pressed]="editing.ratio() === undefined"
        (click)="editing.ratio.set(undefined)"
      >
        <span class="free"></span> {{ 'Free' | text }}
      </button>
      @for (shape of shapes; track shape.label) {
        <button
          type="button"
          [attr.aria-pressed]="editing.ratio() === ratioOf(shape)"
          (click)="cutTo(shape)"
        >
          <span [style.aspect-ratio]="ratioOf(shape)"></span>
          {{ shape.label | text }}
        </button>
      }
    </div>
    <ds-form-field [label]="'Straighten' | text">
      <ds-slider
        showValue
        [min]="-most"
        [max]="most"
        [step]="0.5"
        [format]="degrees"
        [value]="editing.edit().straighten"
        (valueChange)="straighten($event)"
      />
    </ds-form-field>
    <div class="row">
      <button type="button" dsButton variant="secondary" (click)="turn()">
        <ds-icon name="refresh" /> {{ 'Turn right' | text }}
      </button>
      <button type="button" dsButton variant="secondary" (click)="flip()">
        <ds-icon name="compare" /> {{ 'Mirror' | text }}
      </button>
    </div>
    <p>
      {{ '{width} by {height} pixels stay' | text: left() }}
      @if (isCut()) {
        <button type="button" dsButton variant="ghost" (click)="keepAll()">
          {{ 'Keep all of it' | text }}
        </button>
      }
    </p>
  `,
  styleUrls: ['../tools.scss', './crop-tools.scss'],
})
export class CropTools {
  protected readonly editing = inject(PictureEditing);
  private readonly texts = inject(Texts);

  protected readonly shapes = PICTURE_SHAPES;
  protected readonly most = MOST_STRAIGHTENING;
  protected readonly left = computed(() => {
    const picture = this.editing.picture() ?? { width: 0, height: 0 };
    const { width, height } = cutSize(this.editing.edit(), picture);
    return { width, height };
  });
  protected readonly isCut = computed(() => {
    const { width, height } = this.editing.edit().crop;
    return width < 1 || height < 1;
  });
  protected readonly degrees = (value: number): string =>
    `${this.texts.number(value)}°`;

  protected ratioOf({ ratio }: PictureShape): number {
    const { width, height } = this.editing.size();
    return ratio ?? width / height;
  }

  protected cutTo(shape: PictureShape): void {
    const ratio = this.ratioOf(shape);
    this.editing.ratio.set(ratio);
    const { crop } = this.editing.edit();
    this.editing.cut(cropTo(crop, ratio, this.editing.size()));
  }

  protected keepAll(): void {
    this.editing.ratio.set(undefined);
    this.editing.cut(UNTOUCHED.crop);
  }

  protected straighten(degrees: number): void {
    const edit = this.editing.edit();
    if (edit.straighten === degrees) return;
    this.editing.change({ ...edit, straighten: degrees }, true);
  }

  protected turn(): void {
    // A frame that had to keep its shape lies on its side now.
    this.editing.ratio.set(undefined);
    this.editing.change(turnRight(this.editing.edit()));
  }

  protected flip(): void {
    this.editing.change(mirror(this.editing.edit()));
  }
}
