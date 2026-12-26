import { Component, input } from '@angular/core';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { SharedPicture } from '@marketplace/interactions/changing-page';

/**
 * The large picture in its place while the rest of the gallery loads, so the one
 * on the card somebody pressed has something to grow into.
 */
@Component({
  selector: 'listing-gallery-first',
  imports: [MediaImage, SharedPicture],
  template: `<core-media-image
    priority
    quick
    [interactionSharedPicture]="'listing/' + listingId()"
    [picture]="picture()"
    [ratio]="ratio()"
    [sizes]="{ phone: '100vw', desktop: '50vw' }"
  />`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    core-media-image {
      border-radius: var(--radius-card, var(--radius));
    }
    /* As high as the small pictures, which come below it. */
    @container (width < 36rem) {
      :host(.several)::after {
        block-size: calc(4.5rem + 4px);
        content: '';
      }
    }
    @container (width >= 36rem) {
      :host(.several) {
        grid-template-columns: 5rem minmax(0, 1fr);
      }
      :host(.several) core-media-image {
        grid-column: 2;
      }
    }
    @container filled (width > 0) {
      :host(.several) {
        grid-template-columns: minmax(0, 1fr);
      }
      :host(.several)::after {
        content: none;
      }
      :host core-media-image {
        grid-column: 1;
        inline-size: 100%;
        block-size: 100cqb;
        border-radius: 0;
      }
    }
  `,
  host: { '[class.several]': 'several()' },
})
export class GalleryFirst {
  readonly picture = input.required<Picture>();
  readonly ratio = input.required<string>();
  /** Small ones come as well. */
  readonly several = input(false);
  readonly listingId = input.required<string>();
}
