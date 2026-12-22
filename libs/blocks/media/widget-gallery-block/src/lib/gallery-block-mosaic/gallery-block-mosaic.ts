import { Component, input, output } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { GalleryBlockOptions } from '../gallery-block-options';

/** Large and small ones fitted together without a gap in the shape. */
@Component({
  selector: 'blocks-gallery-block-mosaic',
  imports: [BlockHeading, MediaImage, TextPipe],
  template: `<blocks-block-heading [heading]="options().title" />
    <ul>
      @for (picture of pictures().slice(0, 6); track $index) {
        <li>
          <button
            type="button"
            [attr.aria-label]="
              'Show picture {number} in full screen'
                | text: { number: $index + 1 }
            "
            (click)="opened.emit($index)"
          >
            <core-media-image
              ratio="auto"
              [picture]="picture"
              [sizes]="{ phone: '50vw', desktop: $first ? '50vw' : '25vw' }"
            />
          </button>
        </li>
      }
    </ul>`,
  styleUrl: './gallery-block-mosaic.scss',
})
export class GalleryBlockMosaic {
  readonly options = input.required<GalleryBlockOptions>();
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();
}
