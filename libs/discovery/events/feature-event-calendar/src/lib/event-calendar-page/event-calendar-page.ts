import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EventsStore } from '@marketplace/discovery/events/data-access';
import { GuideSkeleton } from '@marketplace/entities/guide/ui';
import { EventCalendarPageFigures } from '../event-calendar-page-figures/event-calendar-page-figures';
import { EventCalendarPageMainSection } from '../event-calendar-page-main-section/event-calendar-page-main-section';
import { EventCalendarPageRelatedSection } from '../event-calendar-page-related-section/event-calendar-page-related-section';

const REQUEST: ListRequest = { filters: { kind: 'event' }, pageSize: 6 };

/** Fairs, open days and workshops in the coming weeks. */
@Component({
  selector: 'discovery-event-calendar-page',
  imports: [
    ErrorMessage,
    EventCalendarPageFigures,
    EventCalendarPageMainSection,
    EventCalendarPageRelatedSection,
    GuideSkeleton,
    PageHeading,
    PageLayout,
    Slot,
  ],
  template: `<core-page-layout page="discovery/events/event-calendar">
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Event calendar"
        intro="Fairs, open days and workshops in the coming weeks."
      />
      <discovery-event-calendar-page-figures [total]="total()" />
      @if (list.hasValue()) {
        <discovery-event-calendar-page-main-section
          [items]="list.value().items"
        />
      } @else if (list.error()) {
        <core-error-message
          message="We couldn’t load this page"
          (retry)="list.reload()"
        />
      } @else {
        <entity-guide-skeleton like="card" [count]="3" />
      }
      <discovery-event-calendar-page-related-section />
    </ng-template>
  </core-page-layout>`,
})
export class EventCalendarPage {
  private readonly store = inject(EventsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly total = computed(() =>
    this.list.hasValue() ? this.list.value().total : undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Event calendar',
      description: 'Fairs, open days and workshops in the coming weeks.',
    }));
  }
}
