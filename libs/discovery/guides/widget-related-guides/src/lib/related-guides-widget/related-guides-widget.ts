import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GuidesStore } from '@marketplace/discovery/guides/data-access';
import { RelatedGuidesCarousel } from '../related-guides-carousel/related-guides-carousel';
import {
  RelatedGuidesOptions,
  readRelatedGuidesOptions,
} from '../related-guides-options';
import { RelatedGuidesRows } from '../related-guides-rows/related-guides-rows';

/** More to read, the most read first. */
@Component({
  selector: 'discovery-related-guides-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    RelatedGuidesCarousel,
    RelatedGuidesRows,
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
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readRelatedGuidesOptions(this.widget.options);
  protected readonly guides = this.store.list(() => ({
    sort: '-views',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
