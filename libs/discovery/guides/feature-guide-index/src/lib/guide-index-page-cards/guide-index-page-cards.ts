import { Component, input } from '@angular/core';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideCard } from '@marketplace/entities/guide/ui';

/** The guides beside each other, as many as fit. */
@Component({
  selector: 'discovery-guide-index-page-cards',
  imports: [GuideCard],
  template: `<ul>
    @for (guide of items(); track guide.id) {
      <li>
        <entity-guide-card
          [guide]="guide"
          [link]="'discovery/guides/guide/' + guide.id"
        />
      </li>
    }
  </ul>`,
  styles: `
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
export class GuideIndexPageCards {
  readonly items = input.required<readonly Guide[]>();
}
