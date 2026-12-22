import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EventsStore } from '@marketplace/discovery/events/data-access';
import { guideTitle } from '@marketplace/entities/guide/model';
import { EventPageHeader } from '../event-page-header/event-page-header';
import { EventPageMainSection } from '../event-page-main-section/event-page-main-section';
import { EventPageRelatedSection } from '../event-page-related-section/event-page-related-section';
import { EventPageSkeleton } from '../event-page-skeleton/event-page-skeleton';
import { EventPageSummary } from '../event-page-summary/event-page-summary';

/** When, where, and what to expect. */
@Component({
  selector: 'discovery-event-page',
  imports: [
    ActionsMenu,
    EventPageHeader,
    EventPageMainSection,
    EventPageRelatedSection,
    EventPageSkeleton,
    EventPageSummary,
    LoadFailure,
    Moments,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './event-page.html',
  styles: `
    .columns {
      display: grid;
      gap: calc(var(--space) * 8);
      margin-block: calc(var(--space) * 6);
    }
    .columns > div {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 8);
      min-inline-size: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    @media (width >= 60rem) {
      .columns {
        grid-template-columns: minmax(0, 1fr) 22rem;
      }
      aside {
        position: sticky;
        inset-block-start: calc(var(--space) * 4);
        align-self: start;
      }
    }
  `,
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

  protected readonly moments = computed((): readonly Moment[] => {
    const guide = this.guide.hasValue() ? this.guide.value() : undefined;
    return [
      { label: 'Starts', at: guide?.startsAt },
      { label: 'Published', at: guide?.publishedAt },
    ];
  });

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
