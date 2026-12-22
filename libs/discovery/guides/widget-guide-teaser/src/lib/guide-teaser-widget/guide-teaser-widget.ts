import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { GuidesStore } from '@marketplace/discovery/guides/data-access';
import { GuideTeaserBanner } from '../guide-teaser-banner/guide-teaser-banner';
import { GuideTeaserCard } from '../guide-teaser-card/guide-teaser-card';
import { GuideTeaserCompact } from '../guide-teaser-compact/guide-teaser-compact';
import { GuideTeaserFull } from '../guide-teaser-full/guide-teaser-full';
import { GuideTeaserOneLine } from '../guide-teaser-one-line/guide-teaser-one-line';
import {
  GuideTeaserOptions,
  readGuideTeaserOptions,
} from '../guide-teaser-options';
import { GuideTeaserSkeleton } from '../guide-teaser-skeleton/guide-teaser-skeleton';

/** The newest guide, for people who don’t know yet what matters. */
@Component({
  selector: 'discovery-guide-teaser-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    GuideTeaserBanner,
    GuideTeaserCard,
    GuideTeaserCompact,
    GuideTeaserFull,
    GuideTeaserOneLine,
    GuideTeaserSkeleton,
    TextPipe,
  ],
  templateUrl: './guide-teaser-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((guides.hasValue() && !guides.value().items.length))`,
  },
})
export class GuideTeaserWidget {
  private readonly widget = injectWidget<GuideTeaserOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GuidesStore);
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readGuideTeaserOptions(this.widget.options);
  protected readonly guides = this.store.list(() => ({
    sort: '-publishedAt',
    filters: { status: 'published' },
    pageSize: 1,
  }));
}
