import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';
import { GuideTeaserOptions } from '../guide-teaser-options';

/** A small picture beside its name. */
@Component({
  selector: 'discovery-guide-teaser-compact',
  imports: [GuideTitlePipe, Image, Link, MarketLink, TextPipe],
  template: `<div class="row">
    <ds-image class="picture" ratio="1" [src]="one().cover?.src" alt="" />
    <div>
      <strong>{{ one() | guideTitle }}</strong>
      <small>{{
        '{count} minutes to read' | text: { count: one().minutes }
      }}</small>
      <a dsLink [coreMarketLink]="'discovery/guides/guide/' + one().id">{{
        options().link | text
      }}</a>
    </div>
  </div>`,
  styles: `
    .row {
      display: grid;
      grid-template-columns: 5rem 1fr;
      gap: calc(var(--space) * 3);
      align-items: center;
    }
    .row > div {
      display: grid;
      justify-items: start;
    }
    .picture {
      overflow: hidden;
      border-radius: var(--radius);
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class GuideTeaserCompact {
  readonly options = input.required<GuideTeaserOptions>();
  readonly one = input.required<Guide>();
}
