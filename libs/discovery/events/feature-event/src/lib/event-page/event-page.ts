import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { EventsStore } from '@marketplace/discovery/events/data-access';
import { guideTitle } from '@marketplace/entities/guide/model';
import { EventPageFacts } from '../event-page-facts/event-page-facts';
import { EventPageHeading } from '../event-page-heading/event-page-heading';
import { EventPageRelated } from '../event-page-related/event-page-related';
import { EventPageSkeleton } from '../event-page-skeleton/event-page-skeleton';
import { EventPageStory } from '../event-page-story/event-page-story';

/** When, where, and what to expect. */
@Component({
  selector: 'discovery-event-page',
  imports: [
    ActionsMenu,
    EventPageFacts,
    EventPageHeading,
    EventPageRelated,
    EventPageSkeleton,
    EventPageStory,
    LoadFailure,
    PageLayout,
    Slot,
  ],
  templateUrl: './event-page.html',
})
export class EventPage {
  private readonly store = inject(EventsStore);

  protected readonly id = injectRouteId();
  protected readonly guide = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const guide = this.guide.hasValue() ? this.guide.value() : undefined;
      return {
        title: guide ? guideTitle(guide) : 'Event',
        description: guide?.summary,
        image: guide?.cover?.src,
      };
    });
  }
}
