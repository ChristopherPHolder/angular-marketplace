import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import { MediaAssetTitlePipe } from '@marketplace/entities/media-asset/ui';

/** How many files there are, and which came last. Fits in a corner. */
@Component({
  selector: 'listing-media-digest',
  imports: [MediaAssetTitlePipe, NumberPipe, TextPipe],
  template: `<p class="total">
      <strong>{{ total() | number }}</strong>
      {{ 'files' | text }}
    </p>
    @if (newest().length) {
      <ul>
        @for (mediaAsset of newest(); track mediaAsset.id) {
          <li>{{ mediaAsset | mediaAssetTitle }}</li>
        }
      </ul>
    }`,
  styles: `
    .total {
      margin: 0;
      color: var(--color-text-muted);
    }
    strong {
      display: block;
      color: var(--color-text);
      font-family: var(--font-heading);
      font-size: 2rem;
      line-height: 1.1;
    }
    ul {
      display: grid;
      gap: var(--space);
      margin: calc(var(--space) * 3) 0 0;
      padding: 0;
      list-style: none;
      font-size: 0.875rem;
    }
    li {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `,
})
export class MediaDigest {
  readonly total = input.required<number>();
  readonly newest = input<readonly MediaAsset[]>([]);
}
