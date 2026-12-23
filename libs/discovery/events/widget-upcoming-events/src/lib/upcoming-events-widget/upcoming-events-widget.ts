import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { EventsStore } from '@marketplace/discovery/events/data-access';
import { GuideCard, GuideRow } from '@marketplace/entities/guide/ui';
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
    EmptyState,
    ErrorMessage,
    GuideCard,
    GuideRow,
    Link,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './upcoming-events-widget.html',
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
export class UpcomingEventsWidget {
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
