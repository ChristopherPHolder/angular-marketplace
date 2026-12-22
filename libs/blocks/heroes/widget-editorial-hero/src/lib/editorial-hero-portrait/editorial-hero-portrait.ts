import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';

/**
 * A tall picture, and the start of the story beside it with a large first
 * letter.
 */
@Component({
  selector: 'blocks-editorial-hero-portrait',
  imports: [GuideTitlePipe, Link, MarketLink, MediaImage, TextPipe],
  template: `@let one = guides()[0];
    <article>
      <div class="picture">
        @if (one.cover; as picture) {
          <core-media-image
            ratio="auto"
            [picture]="picture"
            [sizes]="{ phone: '100vw', desktop: '40vw' }"
            priority
          />
        }
      </div>
      <div class="words">
        <span class="by"
          >{{ one.topic | text }} ·
          {{ '{count} min' | text: { count: one.minutes } }}</span
        >
        <h1>{{ one | guideTitle }}</h1>
        <p class="start">{{ one.sections[0]?.text || one.summary }}</p>
        <a
          dsLink
          [coreMarketLink]="'discovery/guides/guide/' + one.id"
          [attr.aria-label]="
            'Read on: {title}' | text: { title: (one | guideTitle) }
          "
          >{{ 'Read on' | text }}</a
        >
      </div>
    </article>`,
  styleUrl: './editorial-hero-portrait.scss',
})
export class EditorialHeroPortrait {
  readonly guides = input.required<readonly Guide[]>();
}
