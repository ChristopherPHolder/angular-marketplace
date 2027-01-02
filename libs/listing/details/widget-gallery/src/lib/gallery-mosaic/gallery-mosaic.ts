import { Component, computed, input, output, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';
import { SharedPicture } from '@marketplace/interactions/changing-page';

/** As many as people swipe through before they want to see all of them. */
const MOST = 12;

/**
 * One large picture with two beside it. On a phone they are in one row from
 * edge to edge, to swipe through, with a line for each.
 */
@Component({
  selector: 'listing-gallery-mosaic',
  imports: [Button, MediaImage, SharedPicture, TextPipe],
  templateUrl: './gallery-mosaic.html',
  styleUrl: './gallery-mosaic.scss',
})
export class GalleryMosaic {
  readonly listing = input.required<Listing>();
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();

  protected readonly shown = computed(() => this.pictures().slice(0, MOST));
  protected readonly at = signal(0);

  protected follow({ currentTarget }: Event): void {
    const { scrollLeft, clientWidth } = currentTarget as HTMLElement;
    if (clientWidth)
      this.at.set(Math.round(Math.abs(scrollLeft) / clientWidth));
  }
}
