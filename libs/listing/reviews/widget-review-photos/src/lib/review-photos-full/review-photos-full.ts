import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';

/** The first one large, with what is on it, and the others beside it. */
@Component({
  selector: 'listing-review-photos-full',
  imports: [MediaImage, TextPipe],
  template: `<div class="pictures">
    @for (picture of pictures(); track $index) {
      <figure>
        <button
          type="button"
          [attr.aria-label]="
            'Show picture {number} in full screen'
              | text: { number: $index + 1 }
          "
          (click)="opened.emit($index)"
        >
          <core-media-image
            ratio="4 / 3"
            [picture]="picture"
            [sizes]="{ phone: '50vw', desktop: '30vw' }"
          />
        </button>
        @if ($first) {
          <figcaption>{{ picture.alt }}</figcaption>
        }
      </figure>
    }
  </div>`,
  styles: `
    .pictures {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(45%, 11rem), 1fr));
      gap: calc(var(--space) * 3);
    }
    figure {
      margin: 0;
    }
    figure:first-child {
      grid-column: span 2;
      grid-row: span 2;
    }
    figcaption {
      margin-block-start: var(--space);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    button {
      display: block;
      inline-size: 100%;
      overflow: hidden;
      padding: 0;
      border: 0;
      border-radius: var(--radius);
      background: var(--color-border);
      cursor: zoom-in;
    }
  `,
})
export class ReviewPhotosFull {
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();
}
