import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Image } from '@marketplace/design-system/image';
import { Claim } from '@marketplace/entities/claim/model';

/** What there is to know about this claim. */
@Component({
  selector: 'returns-center-refund-decision-page-story',
  imports: [Image, TextPipe],
  templateUrl: './refund-decision-page-story.html',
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
export class RefundDecisionPageStory {
  readonly claim = input.required<Claim>();
}
