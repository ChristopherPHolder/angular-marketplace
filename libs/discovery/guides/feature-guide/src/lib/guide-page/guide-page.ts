import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { KindLabel, KindTile } from '@marketplace/core/kinds/ui';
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
import { GUIDE_KIND } from '@marketplace/entities/guide/model';
import { GuideFacts, GuideStory } from '@marketplace/entities/guide/ui';

/** Read it now, or keep it for later. */
@Component({
  selector: 'discovery-guide-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Each,
    GuideFacts,
    GuideStory,
    KindLabel,
    KindTile,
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
  protected readonly guideKind = GUIDE_KIND;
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
        title: guide ? GUIDE_KIND.titleOf(guide) : 'Guide',
        description: guide?.summary,
        image: guide?.cover?.src,
      };
    });
  }
}
