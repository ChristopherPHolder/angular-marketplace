import { Component, input } from '@angular/core';
import { DatePipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';

/** A framed list for the side of a page: a small picture, the title and the day. */
@Component({
  selector: 'discovery-related-guides-panel',
  imports: [CardLink, DatePipe, GuideTitlePipe, Image, MarketLink],
  template: `<ul [attr.aria-label]="label()">
    @for (guide of guides(); track guide.id) {
      <li>
        <ds-image alt="" ratio="1" [src]="guide.cover?.src" />
        <div>
          <a
            dsCardLink
            [coreMarketLink]="'discovery/guides/guide/' + guide.id"
            >{{ guide | guideTitle }}</a
          >
          @if (guide.publishedAt; as day) {
            <time [attr.datetime]="day">{{ day | date }}</time>
          }
        </div>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      position: relative;
      display: grid;
      grid-template-columns: 5.5rem minmax(0, 1fr);
      align-items: center;
      gap: calc(var(--space) * 5);
      font: 600 0.9375rem / 1.2 var(--font-heading);
      overflow-wrap: anywhere;
    }
    time {
      display: block;
      margin-block-start: calc(var(--space) * 2);
      color: var(--color-text-muted);
      font: 400 0.875rem / 1.4 var(--font-body);
    }
  `,
})
export class RelatedGuidesPanel {
  readonly guides = input.required<readonly Guide[]>();
  readonly label = input.required<string>();
}
