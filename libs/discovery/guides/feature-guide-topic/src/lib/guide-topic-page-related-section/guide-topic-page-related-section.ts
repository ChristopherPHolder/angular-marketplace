import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTile } from '@marketplace/entities/guide/ui';

/** A few other guides. Not there when this is the only one. */
@Component({
  selector: 'discovery-guide-topic-page-related-section',
  imports: [GuideTile, TextPipe],
  template: `@if (items().length) {
    <h2>{{ 'More guides' | text }}</h2>
    <ul>
      @for (guide of items(); track guide.id) {
        <li>
          <entity-guide-tile
            [guide]="guide"
            [link]="'discovery/guides/guide/' + guide.id"
          />
        </li>
      }
    </ul>
  }`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class GuideTopicPageRelatedSection {
  readonly items = input.required<readonly Guide[]>();
}
