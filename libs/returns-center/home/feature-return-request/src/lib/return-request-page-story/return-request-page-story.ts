import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import { Image } from '@marketplace/design-system/image';
import {
  CLAIM_STATUSES,
  Claim,
  ClaimStatus,
} from '@marketplace/entities/claim/model';

const WAY: readonly ClaimStatus[] = [
  'open',
  'waiting-for-seller',
  'waiting-for-buyer',
];

/** What there is to know about this claim. */
@Component({
  selector: 'returns-center-return-request-page-story',
  imports: [Image, StatusWay, TextPipe],
  templateUrl: './return-request-page-story.html',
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
export class ReturnRequestPageStory {
  readonly claim = input.required<Claim>();

  protected readonly statuses = CLAIM_STATUSES;
  protected readonly way = WAY;
}
