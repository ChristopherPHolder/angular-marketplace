import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { SharedPicture } from '@marketplace/interactions/changing-page';
import {
  Magnifier,
  ViewedPicture,
  Viewing,
  ViewingChoice,
} from '@marketplace/interactions/viewing-images';

/** One large picture. How people look closer is what the market chose. */
@Component({
  selector: 'listing-gallery-stage',
  imports: [
    Button,
    Icon,
    Magnifier,
    MediaImage,
    SharedPicture,
    TextPipe,
    ViewedPicture,
    Viewing,
  ],
  template: `<div
      class="frame"
      tabindex="0"
      role="group"
      [interactionViewing]="viewing()"
      [interactionSharedPicture]="listingId()"
      [attr.aria-label]="picture().alt"
      (opened)="opened.emit()"
    >
      <core-media-image
        interactionViewedPicture
        [picture]="picture()"
        [priority]="true"
        [ratio]="ratio()"
        [sizes]="{ phone: '100vw', desktop: '50vw' }"
      />
      <span [interactionMagnifier]="picture().src"></span>
    </div>
    <button
      type="button"
      dsButton
      iconOnly
      variant="secondary"
      size="small"
      [attr.aria-label]="'Show in full screen' | text"
      (click)="opened.emit()"
    >
      <ds-icon name="expand" />
    </button>`,
  styles: `
    :host {
      position: relative;
      display: block;
    }
    .frame {
      position: relative;
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-border);
      cursor: zoom-in;
    }
    button {
      position: absolute;
      inset-block-end: calc(var(--space) * 3);
      inset-inline-end: calc(var(--space) * 3);
    }
  `,
})
export class GalleryStage {
  readonly picture = input.required<Picture>();
  readonly ratio = input('4 / 3');
  /** The card somebody came from shows the same picture, which then moves here. */
  readonly listingId = input('');
  readonly viewing = input<ViewingChoice | ''>('');
  readonly opened = output<void>();
}
