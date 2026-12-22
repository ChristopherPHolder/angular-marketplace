import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { GuidesStore } from '@marketplace/discovery/guides/data-access';
import { guideTitle } from '@marketplace/entities/guide/model';
import { GuidePageFacts } from '../guide-page-facts/guide-page-facts';
import { GuidePageHeading } from '../guide-page-heading/guide-page-heading';
import { GuidePageRelated } from '../guide-page-related/guide-page-related';
import { GuidePageSkeleton } from '../guide-page-skeleton/guide-page-skeleton';
import { GuidePageStory } from '../guide-page-story/guide-page-story';

/** Read it now, or keep it for later. */
@Component({
  selector: 'discovery-guide-page',
  imports: [
    ActionsMenu,
    GuidePageFacts,
    GuidePageHeading,
    GuidePageRelated,
    GuidePageSkeleton,
    GuidePageStory,
    LoadFailure,
    PageLayout,
    Slot,
  ],
  templateUrl: './guide-page.html',
})
export class GuidePage {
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
        title: guide ? guideTitle(guide) : 'Guide',
        description: guide?.summary,
        image: guide?.cover?.src,
      };
    });
  }
}
