import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { BeforeAndAfterOptions } from '../before-and-after-options';

/** All of the same height in one row, to push along. */
@Component({
  selector: 'product-before-and-after-strip',
  imports: [MediaImage, TextPipe],
  template: `<div
    class="strip"
    role="group"
    tabindex="0"
    [attr.aria-label]="options().title | text"
  >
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
          [sizes]="{ phone: '70vw', desktop: '22rem' }"
        />
      </button>
    }
  </div>`,
  styles: `
    .strip {
      display: flex;
      gap: calc(var(--space) * 2);
      overflow-x: auto;
      scroll-snap-type: x proximity;
    }
    button {
      flex: none;
      block-size: 13rem;
      inline-size: 18rem;
      overflow: hidden;
      padding: 0;
      border: 0;
      border-radius: var(--radius);
      background: var(--color-border);
      cursor: zoom-in;
      scroll-snap-align: start;
    }
    core-media-image {
      block-size: 100%;
    }
  `,
})
export class BeforeAndAfterStrip {
  readonly options = input.required<BeforeAndAfterOptions>();
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();
}
