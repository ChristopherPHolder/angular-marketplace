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
import { GuidesStore } from '@marketplace/discovery/guides/data-access';
import { guideTitle } from '@marketplace/entities/guide/model';
import {
  GuideLabel,
  GuideTile,
  GuideTitlePipe,
} from '@marketplace/entities/guide/ui';
import { GuidePageFacts } from '../guide-page-facts/guide-page-facts';
import { GuidePageStory } from '../guide-page-story/guide-page-story';

/** Read it now, or keep it for later. */
@Component({
  selector: 'discovery-guide-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Each,
    GuideLabel,
    GuidePageFacts,
    GuidePageStory,
    GuideTile,
    GuideTitlePipe,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './guide-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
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
