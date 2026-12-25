import { Component, inject } from '@angular/core';
import { KindCard, KindRow } from '@marketplace/core/kinds/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { EventsStore } from '@marketplace/discovery/events/data-access';
import { GUIDE_KIND } from '@marketplace/entities/guide/model';
import { GUIDE_VIEWS } from '@marketplace/entities/guide/ui';
import { toDay } from '@marketplace/toolkit/dates';
import {
  UpcomingEventsOptions,
  readUpcomingEventsOptions,
} from '../upcoming-events-options';

/** Meetings, courses and fairs around the market. */
@Component({
  selector: 'discovery-upcoming-events-widget',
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
  templateUrl: './upcoming-events-widget.html',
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
export class UpcomingEventsWidget {
  protected readonly guideViews = GUIDE_VIEWS;
  protected readonly guideKind = GUIDE_KIND;
  private readonly widget = injectWidget<UpcomingEventsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EventsStore);
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readUpcomingEventsOptions(this.widget.options);
  protected readonly guides = this.store.list(() => ({
    sort: 'startsAt',
    filters: {
      kind: 'event',
      status: 'published',
      startsAt: `${toDay(new Date())}..`,
    },
    pageSize: this.options.count,
  }));
}
