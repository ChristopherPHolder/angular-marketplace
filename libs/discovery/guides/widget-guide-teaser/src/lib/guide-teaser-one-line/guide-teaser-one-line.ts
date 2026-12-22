import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';
import { GuideTeaserOptions } from '../guide-teaser-options';

/** A line of text with a link, between two paragraphs. */
@Component({
  selector: 'discovery-guide-teaser-one-line',
  imports: [GuideTitlePipe, Link, MarketLink, TextPipe],
  template: `<p>
    <b>{{ options().title | text }}</b> <span>{{ one() | guideTitle }}</span>
    <a dsLink [coreMarketLink]="'discovery/guides/guide/' + one().id">{{
      options().link | text
    }}</a>
  </p>`,
  styles: `
    p {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: calc(var(--space) * 1) calc(var(--space) * 3);
      margin: 0;
      padding-block: calc(var(--space) * 3);
      border-block: 1px solid var(--color-border);
    }
  `,
})
export class GuideTeaserOneLine {
  readonly options = input.required<GuideTeaserOptions>();
  readonly one = input.required<Guide>();
}
