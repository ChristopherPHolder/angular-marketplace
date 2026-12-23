import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Article } from '@marketplace/entities/article/model';
import { ArticleTitlePipe } from '@marketplace/entities/article/ui';

/** Tells one of the articles from the others. */
@Component({
  selector: 'personalization-targeted-content-page-item',
  imports: [ArticleTitlePipe, Image, MarketLink],
  template: `<ds-image [src]="article().picture?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'personalization/content-targeting/content-variant/' + article().id
        "
        >{{ article() | articleTitle }}</a
      >
      <small>
        <span>{{ article().authorName }}</span>
        @if (article().editorId) {
          <span>{{ article().editorName }}</span>
        }
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class TargetedContentPageItem {
  readonly article = input.required<Article>();
}
