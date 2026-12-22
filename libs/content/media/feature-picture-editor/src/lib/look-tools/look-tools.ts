import { Component, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Slider } from '@marketplace/design-system/slider';
import { PictureArtwork } from '@marketplace/content/media/ui';
import {
  ColorLook,
  NAMED_LOOKS,
  isSameLook,
} from '@marketplace/content/media/util';
import { PictureEditing } from '../picture-editing';

const PARTS: readonly {
  readonly part: keyof ColorLook;
  readonly label: string;
  readonly least: number;
}[] = [
  { part: 'brightness', label: 'Brightness', least: -100 },
  { part: 'contrast', label: 'Contrast', least: -100 },
  { part: 'saturation', label: 'Strength of colors', least: -100 },
  { part: 'warmth', label: 'Warmth', least: -100 },
  { part: 'fade', label: 'Fading', least: 0 },
];

/** Light and color: a look to start from, and everything it is made of. */
@Component({
  selector: 'content-look-tools',
  imports: [FormField, PictureArtwork, Slider, TextPipe],
  template: `
    @if (editing.picture(); as picture) {
      <div class="looks" role="group" [attr.aria-label]="'Looks' | text">
        @for (one of looks; track one.label) {
          <button
            type="button"
            [attr.aria-pressed]="isChosen(one.look)"
            (click)="show(one.look)"
          >
            <svg
              aria-hidden="true"
              [contentPictureArtwork]="picture.src"
              [size]="picture"
              [edit]="{
                turn: editing.edit().turn,
                mirrored: editing.edit().mirrored,
                straighten: editing.edit().straighten,
                crop: editing.edit().crop,
                look: one.look,
                marks: [],
              }"
            ></svg>
            {{ one.label | text }}
          </button>
        }
      </div>
    }
    @for (one of parts; track one.part) {
      <ds-form-field [label]="one.label | text">
        <ds-slider
          showValue
          [min]="one.least"
          [value]="editing.edit().look[one.part]"
          (valueChange)="set(one.part, $event)"
        />
      </ds-form-field>
    }
  `,
  styleUrls: ['../tools.scss', './look-tools.scss'],
})
export class LookTools {
  protected readonly editing = inject(PictureEditing);
  protected readonly looks = NAMED_LOOKS;
  protected readonly parts = PARTS;

  protected isChosen(look: ColorLook): boolean {
    return isSameLook(this.editing.edit().look, look);
  }

  protected show(look: ColorLook): void {
    if (this.isChosen(look)) return;
    this.editing.change({ ...this.editing.edit(), look });
  }

  protected set(part: keyof ColorLook, value: number): void {
    const edit = this.editing.edit();
    if (edit.look[part] === value) return;
    this.editing.change(
      { ...edit, look: { ...edit.look, [part]: value } },
      true,
    );
  }
}
