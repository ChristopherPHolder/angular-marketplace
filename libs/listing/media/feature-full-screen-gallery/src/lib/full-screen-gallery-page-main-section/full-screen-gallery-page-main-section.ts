import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import { MediaAssetCard } from '@marketplace/entities/media-asset/ui';

/** The newest files. */
@Component({
  selector: 'listing-full-screen-gallery-page-main-section',
  imports: [EmptyState, MediaAssetCard, TextPipe],
  template: `<h2>{{ 'The newest' | text }}</h2>
    @if (items().length) {
      <ul>
        @for (mediaAsset of items(); track mediaAsset.id) {
          <li><entity-media-asset-card [mediaAsset]="mediaAsset" /></li>
        }
      </ul>
    } @else {
      <ds-empty-state
        icon="image"
        [level]="3"
        [heading]="'Nothing here yet' | text"
      >
        <p>{{ 'What is new shows up here first.' | text }}</p>
      </ds-empty-state>
    }`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.375rem;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class FullScreenGalleryPageMainSection {
  readonly items = input.required<readonly MediaAsset[]>();
}
