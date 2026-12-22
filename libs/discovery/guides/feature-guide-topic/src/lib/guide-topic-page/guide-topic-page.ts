import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { GuidesStore } from '@marketplace/discovery/guides/data-access';
import { guideTitle } from '@marketplace/entities/guide/model';
import { GuideTopicPageFacts } from '../guide-topic-page-facts/guide-topic-page-facts';
import { GuideTopicPageHeading } from '../guide-topic-page-heading/guide-topic-page-heading';
import { GuideTopicPageRelated } from '../guide-topic-page-related/guide-topic-page-related';
import { GuideTopicPageSkeleton } from '../guide-topic-page-skeleton/guide-topic-page-skeleton';
import { GuideTopicPageStory } from '../guide-topic-page-story/guide-topic-page-story';

/** All advice about one subject. */
@Component({
  selector: 'discovery-guide-topic-page',
  imports: [
    ActionsMenu,
    GuideTopicPageFacts,
    GuideTopicPageHeading,
    GuideTopicPageRelated,
    GuideTopicPageSkeleton,
    GuideTopicPageStory,
    LoadFailure,
    PageLayout,
    Slot,
  ],
  templateUrl: './guide-topic-page.html',
})
export class GuideTopicPage {
  private readonly store = inject(GuidesStore);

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
        title: guide ? guideTitle(guide) : 'Guide topic',
        description: guide?.summary,
        image: guide?.cover?.src,
      };
    });
  }
}
