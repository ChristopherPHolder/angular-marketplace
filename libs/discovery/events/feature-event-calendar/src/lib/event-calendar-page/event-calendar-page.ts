import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EventsStore } from '@marketplace/discovery/events/data-access';
import { GuideSkeleton } from '@marketplace/entities/guide/ui';
import { EventCalendarPageMainSection } from '../event-calendar-page-main-section/event-calendar-page-main-section';
import { EventCalendarPageRelatedSection } from '../event-calendar-page-related-section/event-calendar-page-related-section';

const REQUEST: ListRequest = { filters: { kind: 'event' }, pageSize: 6 };

/** Fairs, open days and workshops in the coming weeks. */
@Component({
  selector: 'discovery-event-calendar-page',
  imports: [
    ErrorMessage,
    EventCalendarPageMainSection,
    EventCalendarPageRelatedSection,
    GuideSkeleton,
    PageHeading,
    PageLayout,
    Slot,
  ],
  templateUrl: './event-calendar-page.html',
})
export class EventCalendarPage {
  private readonly store = inject(EventsStore);

  protected readonly list = this.store.list(() => REQUEST);

  constructor() {
    describePage(() => ({
      title: 'Event calendar',
      description: 'Fairs, open days and workshops in the coming weeks.',
    }));
  }
}
