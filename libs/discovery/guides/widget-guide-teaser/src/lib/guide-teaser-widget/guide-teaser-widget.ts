import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Image } from '@marketplace/design-system/image';
import { GuidesStore } from '@marketplace/discovery/guides/data-access';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';
import {
  GuideTeaserOptions,
  readGuideTeaserOptions,
} from '../guide-teaser-options';
import { GuideTeaserSkeleton } from '../guide-teaser-skeleton/guide-teaser-skeleton';

/** The newest guide, for people who don’t know yet what matters. */
@Component({
  selector: 'discovery-guide-teaser-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    GuideTeaserSkeleton,
    GuideTitlePipe,
    Image,
    MarketLink,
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
    .wide {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    @container (width >= 44rem) {
      .wide {
        grid-template-columns: 1fr 1fr;
        align-items: center;
      }
    }
    .picture {
      overflow: hidden;
      border-radius: var(--radius);
    }
    .over {
      margin: 0;
      color: var(--color-primary);
      font-weight: 600;
    }
    h2 {
      margin: calc(var(--space) * 2) 0;
      font: 700 clamp(1.5rem, 6cqi, 2.5rem) / 1.15 var(--font-heading);
      text-wrap: balance;
    }
    p {
      max-inline-size: 55ch;
    }
    .small {
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((guides.hasValue() && !guides.value().items.length))`,
  },
})
export class GuideTeaserWidget {
  private readonly widget = injectWidget<GuideTeaserOptions>();
  private readonly store = inject(GuidesStore);
  protected readonly options = readGuideTeaserOptions(this.widget.options);
  protected readonly guides = this.store.list(() => ({
    sort: '-publishedAt',
    filters: { status: 'published' },
    pageSize: 1,
  }));
}
