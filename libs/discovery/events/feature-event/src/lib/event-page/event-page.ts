import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { EventsStore } from '@marketplace/discovery/events/data-access';
import { guideTitle } from '@marketplace/entities/guide/model';
import {
  GuideLabel,
  GuideTile,
  GuideTitlePipe,
} from '@marketplace/entities/guide/ui';
import { EventPageFacts } from '../event-page-facts/event-page-facts';
import { EventPageStory } from '../event-page-story/event-page-story';

/** When, where, and what to expect. */
@Component({
  selector: 'discovery-event-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Each,
    EventPageFacts,
    EventPageStory,
    GuideLabel,
    GuideTile,
    GuideTitlePipe,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './event-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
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
