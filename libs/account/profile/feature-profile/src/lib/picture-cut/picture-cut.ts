import { Component, input, output, viewChild } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { ImageCropper } from '@marketplace/design-system/image-cropper';

/** As large as anybody sees it, on a sharp screen. */
const LONGEST = 640;

/** Chooses the square of a picture that others see. */
@Component({
  selector: 'account-picture-cut',
  imports: [Button, Dialog, ImageCropper, TextPipe],
  template: `<ds-dialog
    [open]="true"
    (openChange)="$event || canceled.emit()"
    [heading]="'What others see' | text"
    [closeLabel]="'Close' | text"
  >
    <ds-image-cropper
      [src]="src()"
      [ratio]="1"
      [alt]="'The picture you chose' | text"
      [moveLabel]="'Move the frame' | text"
      [resizeLabel]="'Change the size of the frame' | text"
    />
    <button
      slot="actions"
      dsButton
      type="button"
      variant="ghost"
      (click)="canceled.emit()"
    >
      {{ 'Cancel' | text }}
    </button>
    <button slot="actions" dsButton type="button" (click)="keep()">
      {{ 'Use this part' | text }}
    </button>
  </ds-dialog>`,
})
export class PictureCut {
  /** Where the browser keeps the chosen file. */
  readonly src = input.required<string>();

  readonly kept = output<Blob>();
  readonly canceled = output<void>();

  private readonly cropper = viewChild.required(ImageCropper);

  protected async keep(): Promise<void> {
    const part = await this.cropper().toBlob('image/jpeg', LONGEST);
    if (part) this.kept.emit(part);
    else this.canceled.emit();
  }
}
