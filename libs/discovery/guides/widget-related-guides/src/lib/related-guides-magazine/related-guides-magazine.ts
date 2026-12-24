import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';

/** The front of a magazine: the first guide large, the others beside each other below. */
@Component({
  selector: 'discovery-related-guides-magazine',
  imports: [
    Card,
    CardLink,
    DatePipe,
    GuideTitlePipe,
    Image,
    MarketLink,
    TextPipe,
  ],
  template: `<ul [attr.aria-label]="label()">
    @for (guide of guides(); track guide.id) {
      <li>
        <ds-card layout="vertical">
          <ds-image
            slot="media"
            alt=""
            ratio="3 / 2"
            [src]="guide.cover?.src"
            [priority]="$first"
          />
          <div class="words">
            <h3>
              <a
                dsCardLink
                [coreMarketLink]="'discovery/guides/guide/' + guide.id"
                >{{ guide | guideTitle }}</a
              >
            </h3>
            <p class="facts">
              <span>{{ guide.authorName }}</span>
              @if (guide.publishedAt; as day) {
                <time [attr.datetime]="day">{{ day | date }}</time>
              }
            </p>
            <p class="summary">{{ guide.summary | text }}</p>
          </div>
        </ds-card>
      </li>
    }
  </ul>`,
  styleUrl: './related-guides-magazine.scss',
})
export class RelatedGuidesMagazine {
  readonly guides = input.required<readonly Guide[]>();
  readonly label = input.required<string>();
}
