import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { GuidesStore } from '@marketplace/discovery/guides/data-access';
import { RelatedGuidesCarousel } from '../related-guides-carousel/related-guides-carousel';
import { RelatedGuidesCompact } from '../related-guides-compact/related-guides-compact';
import { RelatedGuidesFull } from '../related-guides-full/related-guides-full';
import {
  RelatedGuidesOptions,
  readRelatedGuidesOptions,
} from '../related-guides-options';
import { RelatedGuidesRows } from '../related-guides-rows/related-guides-rows';
import { RelatedGuidesSkeleton } from '../related-guides-skeleton/related-guides-skeleton';
import { RelatedGuidesTable } from '../related-guides-table/related-guides-table';

/** More to read, the most read first. */
@Component({
  selector: 'discovery-related-guides-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Link,
    MarketLink,
    RelatedGuidesCarousel,
    RelatedGuidesCompact,
    RelatedGuidesFull,
    RelatedGuidesRows,
    RelatedGuidesSkeleton,
    RelatedGuidesTable,
    TextPipe,
  ],
  templateUrl: './related-guides-widget.html',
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
    a[dsLink] {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((guides.hasValue() && !guides.value().items.length))`,
  },
})
export class RelatedGuidesWidget {
  private readonly widget = injectWidget<RelatedGuidesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GuidesStore);
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readRelatedGuidesOptions(this.widget.options);
  protected readonly guides = this.store.list(() => ({
    sort: '-views',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
