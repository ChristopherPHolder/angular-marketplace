import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideRow } from '@marketplace/entities/guide/ui';
import { RelatedGuidesOptions } from '../related-guides-options';

/** One below the other, with a picture. */
@Component({
  selector: 'discovery-related-guides-rows',
  imports: [GuideRow, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of guides(); track item.id) {
      <li>
        <entity-guide-row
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
      gap: 0;
    }
    li {
      padding-block: calc(var(--space) * 4);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class RelatedGuidesRows {
  readonly options = input.required<RelatedGuidesOptions>();
  readonly guides = input.required<readonly Guide[]>();
}
