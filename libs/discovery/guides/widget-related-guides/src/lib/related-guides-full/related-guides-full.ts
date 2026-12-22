import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideCard } from '@marketplace/entities/guide/ui';
import { RelatedGuidesOptions } from '../related-guides-options';

/** Everything the same size, as many beside each other as fit. */
@Component({
  selector: 'discovery-related-guides-full',
  imports: [GuideCard, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of guides(); track item.id) {
      <li>
        <entity-guide-card
          [guide]="item"
          [link]="'discovery/guides/guide/' + item.id"
        />
      </li>
    }
  </ul>`,
  styles: `
    :host {
      display: block;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
    }
  `,
})
export class RelatedGuidesFull {
  readonly options = input.required<RelatedGuidesOptions>();
  readonly guides = input.required<readonly Guide[]>();
}
