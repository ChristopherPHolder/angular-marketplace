import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Image } from '@marketplace/design-system/image';
import { Review } from '@marketplace/entities/review/model';

/** What there is to know about this review. */
@Component({
  selector: 'trust-safety-suspect-review-page-story',
  imports: [Image, TextPipe],
  templateUrl: './suspect-review-page-story.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .pictures {
      grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class SuspectReviewPageStory {
  readonly review = input.required<Review>();
}
