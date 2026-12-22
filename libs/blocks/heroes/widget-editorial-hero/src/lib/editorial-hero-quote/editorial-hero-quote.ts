import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';

/** No picture. The first sentence of the story, set as large as it can be. */
@Component({
  selector: 'blocks-editorial-hero-quote',
  imports: [GuideTitlePipe, Icon, MarketLink, TextPipe],
  template: `@let one = guides()[0];
    <a [coreMarketLink]="'discovery/guides/guide/' + one.id">
      <span class="mark" aria-hidden="true">“</span>
      <span class="words">{{ one.summary }}</span>
      <span class="from">
        <h2>{{ one | guideTitle }}</h2>
        <span
          >{{ 'By {name}' | text: { name: one.authorName } }}
          <ds-icon name="arrow-right"
        /></span>
      </span>
    </a>`,
  styleUrl: './editorial-hero-quote.scss',
})
export class EditorialHeroQuote {
  readonly guides = input.required<readonly Guide[]>();
}
