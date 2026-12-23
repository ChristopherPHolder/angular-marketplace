import { Component, computed, inject } from '@angular/core';
import { HelpStore } from '@marketplace/communication/help/data-access';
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
import { Guide, guideTitle } from '@marketplace/entities/guide/model';
import {
  GuideFacts,
  GuideInspector,
  GuideLabel,
  GuideStory,
  GuideTile,
  GuideTitlePipe,
} from '@marketplace/entities/guide/ui';

/** Did it help? Tell us below. */
@Component({
  selector: 'communication-help-article-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    GuideFacts,
    GuideInspector,
    GuideLabel,
    GuideStory,
    GuideTile,
    GuideTitlePipe,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './help-article-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class HelpArticlePage {
  private readonly store = inject(HelpStore);

  protected readonly saving = new Attempt();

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
        title: guide ? guideTitle(guide) : 'Help article',
        description: guide?.summary,
        image: guide?.cover?.src,
      };
    });
  }

  protected async save(changes: Partial<Guide>): Promise<void> {
    const guide = this.guide.value();
    if (!guide) return;
    await this.saving.run(async () =>
      this.guide.set(await this.store.change(guide.id, changes)),
    );
  }
}
