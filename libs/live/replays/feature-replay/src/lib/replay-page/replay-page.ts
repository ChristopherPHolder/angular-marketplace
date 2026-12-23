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
import { ReplaysStore } from '@marketplace/live/replays/data-access';
import { ReplayPageFacts } from '../replay-page-facts/replay-page-facts';
import { ReplayPageStory } from '../replay-page-story/replay-page-story';

/** The whole show, with what was sold at which minute. */
@Component({
  selector: 'live-replay-page',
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
    ReplayPageFacts,
    ReplayPageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './replay-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ReplayPage {
  private readonly store = inject(ReplaysStore);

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
        title: liveShow ? liveShowTitle(liveShow) : 'Replay',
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
