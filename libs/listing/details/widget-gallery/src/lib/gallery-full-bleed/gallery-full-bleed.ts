import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';

/** From one edge of the screen to the other, one picture at a time. */
@Component({
  selector: 'listing-gallery-full-bleed',
  imports: [MediaImage, TextPipe],
  template: `<div
    class="gallery"
    role="region"
    tabindex="0"
    [attr.aria-label]="'Pictures' | text"
  >
    @for (picture of pictures(); track picture.src) {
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
          [sizes]="{ phone: '100vw', desktop: '100vw' }"
        />
        <span class="count">{{ $index + 1 }} / {{ pictures().length }}</span>
      </button>
    }
  </div>`,
  styles: `
    .gallery {
      display: grid;
      grid-auto-columns: 100%;
      grid-auto-flow: column;
      overflow-x: auto;
      margin-inline: calc(50% - 50vw);
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
    }
    button {
      position: relative;
      block-size: min(70svh, 44rem);
      padding: 0;
      border: 0;
      background: var(--color-border);
      cursor: zoom-in;
      scroll-snap-align: center;
    }
    core-media-image {
      block-size: 100%;
    }
    .count {
      position: absolute;
      inset-block-end: calc(var(--space) * 4);
      inset-inline-end: calc(var(--space) * 4);
      padding: calc(var(--space) * 1) calc(var(--space) * 3);
      border-radius: 99px;
      background: var(--color-surface);
      color: var(--color-text);
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class GalleryFullBleed {
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();
}
