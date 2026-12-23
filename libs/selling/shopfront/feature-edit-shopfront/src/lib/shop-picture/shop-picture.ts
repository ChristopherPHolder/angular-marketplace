import { Component, effect, inject, input, model, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Uploads } from '@marketplace/core/media/data-access';
import { PictureUploads } from '@marketplace/core/media/ui';
import { Picture, Upload } from '@marketplace/core/media/util';
import { Button } from '@marketplace/design-system/button';
import { Image } from '@marketplace/design-system/image';

/** One picture of the shop, and a place to put another one. */
@Component({
  selector: 'selling-shop-picture',
  imports: [Button, Image, PictureUploads, TextPipe],
  providers: [Uploads],
  template: `<h3>{{ label() | text }}</h3>
    @if (picture(); as shown) {
      <ds-image [src]="shown.src" alt="" [ratio]="ratio()" />
      <button
        dsButton
        variant="secondary"
        size="small"
        type="button"
        [attr.aria-label]="
          'Another picture: {name}' | text: { name: (label() | text) }
        "
        [attr.aria-expanded]="isReplacing()"
        (click)="isReplacing.set(!isReplacing())"
      >
        {{ 'Another picture' | text }}
      </button>
    }
    @if (!picture() || isReplacing()) {
      <core-picture-uploads
        [uploads]="uploads.all()"
        [most]="1"
        (added)="uploads.add($event)"
        (removed)="uploads.remove($event)"
        (retried)="uploads.retry($event)"
        >{{ hint() | text }}</core-picture-uploads
      >
    }`,
  styles: `
    :host {
      display: grid;
      align-content: start;
      justify-items: start;
      gap: calc(var(--space) * 3);
      min-inline-size: 0;
    }
    h3 {
      margin: 0;
      font: 600 1rem / 1.3 var(--font-body);
    }
    ds-image,
    core-picture-uploads {
      inline-size: 100%;
    }
    ds-image {
      overflow: hidden;
      border-radius: var(--radius);
    }
  `,
})
export class ShopPicture {
  protected readonly uploads = inject(Uploads);

  /** In English. */
  readonly label = input.required<string>();
  readonly hint = input.required<string>();
  /** Width through height, such as `4` for a banner. */
  readonly ratio = input<string>('1');
  readonly picture = model<Picture | undefined>();

  /** The old one stays until the new one is there. */
  protected readonly isReplacing = signal(false);

  constructor() {
    // As soon as it has arrived, it is the picture.
    effect(() => {
      const [arrived] = this.uploads.pictures();
      if (!arrived) return;
      this.picture.set(arrived);
      this.isReplacing.set(false);
      this.uploads
        .all()
        .forEach((upload: Upload) => this.uploads.remove(upload));
    });
  }
}
