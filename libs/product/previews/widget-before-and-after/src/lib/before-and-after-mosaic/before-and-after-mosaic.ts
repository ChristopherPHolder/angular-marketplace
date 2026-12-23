import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';

/** Tiles of different sizes without gaps. */
@Component({
  selector: 'product-before-and-after-mosaic',
  imports: [MediaImage, TextPipe],
  template: `<div class="mosaic">
    @for (picture of pictures(); track $index) {
      <button
        type="button"
        [attr.aria-label]="
          'Show picture {number} in full screen' | text: { number: $index + 1 }
        "
        (click)="opened.emit($index)"
      >
        <core-media-image
          ratio="auto"
          [picture]="picture"
          [sizes]="{ phone: '50vw', desktop: '25vw' }"
        />
      </button>
    }
  </div>`,
  styles: `
    .mosaic {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr));
      grid-auto-rows: 7rem;
      grid-auto-flow: dense;
      gap: 3px;
      overflow: hidden;
      border-radius: var(--radius);
    }
    button {
      overflow: hidden;
      padding: 0;
      border: 0;
      background: var(--color-border);
      cursor: zoom-in;
    }
    button:nth-child(3n + 1) {
      grid-column: span 2;
      grid-row: span 2;
    }
    core-media-image {
      block-size: 100%;
    }
  `,
})
export class BeforeAndAfterMosaic {
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();
}
