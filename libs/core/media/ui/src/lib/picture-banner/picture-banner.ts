import { Component, computed, input } from '@angular/core';
import { Picture, backdropOf } from '@marketplace/core/media/util';
import {
  SharedPicture,
  SharedTitle,
} from '@marketplace/interactions/changing-page';
import { MediaImage } from '../media-image/media-image';

/**
 * Says in large letters what a page is about, next to its picture. It is as high
 * as this from the start, so nothing below it moves.
 *
 * ```html
 * <core-picture-banner
 *   [heading]="category.name"
 *   [picture]="category.picture"
 *   [shared]="'category/' + category.id"
 * />
 * ```
 */
@Component({
  selector: 'core-picture-banner',
  imports: [MediaImage, SharedPicture, SharedTitle],
  template: `
    <header [style.background]="backdrop()">
      <div class="words">
        @if (heading()) {
          <h1 [interactionSharedTitle]="shared()">{{ heading() }}</h1>
        }
        @if (text()) {
          <p>{{ text() }}</p>
        }
        <ng-content />
      </div>
      @if (picture(); as picture) {
        <core-media-image
          bare
          quick
          priority
          ratio="auto"
          [interactionSharedPicture]="shared()"
          [sharedCutOut]="picture.isCutOut"
          [picture]="picture"
          [sizes]="{ phone: '45vw', desktop: '30rem' }"
        />
      }
    </header>
  `,
  styleUrl: './picture-banner.scss',
})
export class PictureBanner {
  /** Empty while it loads. */
  readonly heading = input<string>();
  readonly text = input<string>();
  readonly picture = input<Picture>();
  /** Such as `category/demo:4`: its card on another page grows into this. */
  readonly shared = input<string>();

  protected readonly backdrop = computed(() => {
    const picture = this.picture();
    return picture && backdropOf(picture);
  });
}
