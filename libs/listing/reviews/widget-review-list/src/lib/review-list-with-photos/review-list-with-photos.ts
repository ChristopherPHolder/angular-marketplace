import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Rating } from '@marketplace/design-system/rating';
import { Review } from '@marketplace/entities/review/model';
import { ReviewTitlePipe } from '@marketplace/entities/review/ui';

/** What buyers photographed, large beside what they write. */
@Component({
  selector: 'listing-review-list-with-photos',
  imports: [MediaImage, Rating, ReviewTitlePipe, TextPipe],
  templateUrl: './review-list-with-photos.html',
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    li {
      display: grid;
      gap: calc(var(--space) * 4);
    }
    @container (width >= 32rem) {
      li {
        grid-template-columns: 14rem 1fr;
        align-items: center;
      }
    }
    core-media-image {
      overflow: hidden;
      border-radius: var(--radius);
    }
    h3 {
      margin: 0 0 var(--space);
      font: 600 1.125rem var(--font-heading);
    }
    p {
      margin: calc(var(--space) * 2) 0;
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class ReviewListWithPhotos {
  readonly reviews = input.required<readonly Review[]>();
}
