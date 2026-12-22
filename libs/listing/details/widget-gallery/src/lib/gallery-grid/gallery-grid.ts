import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';

/** The first five pictures at once, and a button for the rest. */
@Component({
  selector: 'listing-gallery-grid',
  imports: [Button, Icon, MediaImage, TextPipe],
  template: `<div class="gallery">
    @for (picture of pictures().slice(0, 5); track picture.src) {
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
          [priority]="$first"
          [sizes]="{ phone: '50vw', desktop: $first ? '40vw' : '20vw' }"
        />
      </button>
    }
    <button
      type="button"
      dsButton
      class="all"
      size="small"
      variant="secondary"
      (click)="opened.emit(0)"
    >
      <ds-icon name="grid" />
      {{ 'Show all {count} pictures' | text: { count: pictures().length } }}
    </button>
  </div>`,
  styles: `
    .gallery {
      position: relative;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: calc(var(--space) * 2);
      overflow: hidden;
      border-radius: var(--radius);
    }
    .gallery > button:not(.all) {
      overflow: hidden;
      padding: 0;
      border: 0;
      background: var(--color-border);
      cursor: zoom-in;
    }
    .gallery > button:first-child {
      grid-column: span 2;
    }
    core-media-image {
      block-size: 100%;
      min-block-size: 8rem;
      transition: scale var(--motion);
    }
    @media (hover: hover) {
      button:hover core-media-image {
        scale: 1.03;
      }
    }
    .all {
      position: absolute;
      inset-block-end: calc(var(--space) * 3);
      inset-inline-end: calc(var(--space) * 3);
    }
    @container (width >= 40rem) {
      .gallery {
        grid-template-columns: repeat(4, 1fr);
        grid-template-rows: repeat(2, minmax(0, 13rem));
      }
      .gallery > button:first-child {
        grid-column: span 2;
        grid-row: span 2;
      }
    }
  `,
})
export class GalleryGrid {
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();
}
