import { Component, inject } from '@angular/core';
import { KindCard, KindRow } from '@marketplace/core/kinds/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { GuidesStore } from '@marketplace/discovery/guides/data-access';
import { GUIDE_KIND } from '@marketplace/entities/guide/model';
import { GUIDE_VIEWS } from '@marketplace/entities/guide/ui';
import {
  RelatedGuidesOptions,
  readRelatedGuidesOptions,
} from '../related-guides-options';

/** More to read, the most read first. */
@Component({
  selector: 'discovery-related-guides-widget',
  imports: [
    Arrangement,
    Each,
    KindCard,
    KindRow,
    Link,
    MarketLink,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './related-guides-widget.html',
  styles: `
    :host {
      display: block;
    }
    a[dsLink] {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class RelatedGuidesWidget {
  protected readonly guideViews = GUIDE_VIEWS;
  protected readonly guideKind = GUIDE_KIND;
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
