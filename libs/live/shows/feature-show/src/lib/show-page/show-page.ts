import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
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
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LiveShow, liveShowTitle } from '@marketplace/entities/live-show/model';
import {
  LiveShowHighlight,
  LiveShowInspector,
  LiveShowLabel,
  LiveShowTile,
  LiveShowTitlePipe,
} from '@marketplace/entities/live-show/ui';
import { ShowsStore } from '@marketplace/live/shows/data-access';
import { ShowPageFacts } from '../show-page-facts/show-page-facts';
import { ShowPageStory } from '../show-page-story/show-page-story';

/** When it starts, what is sold and who hosts. */
@Component({
  selector: 'live-show-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LiveShowHighlight,
    LiveShowInspector,
    LiveShowLabel,
    LiveShowTile,
    LiveShowTitlePipe,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    ShowPageFacts,
    ShowPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './show-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ShowPage {
  private readonly store = inject(ShowsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly liveShow = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const liveShow = this.liveShow.hasValue()
        ? this.liveShow.value()
        : undefined;
      return {
        title: liveShow ? liveShowTitle(liveShow) : 'Show',
        description: liveShow?.description,
        image: liveShow?.cover?.src,
      };
    });
  }

  protected async save(changes: Partial<LiveShow>): Promise<void> {
    const liveShow = this.liveShow.value();
    if (!liveShow) return;
    await this.saving.run(async () =>
      this.liveShow.set(await this.store.change(liveShow.id, changes)),
    );
  }
}
