import { Component, inject, signal } from '@angular/core';
import { StoriesStore } from '@marketplace/community/stories/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { guideDraftFrom } from '../guide-draft';
import { STEPS } from '../write-a-story-steps';

/** Two pictures and five sentences are enough. */
@Component({
  selector: 'community-write-a-story-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './write-a-story-page.html',
})
export class WriteAStoryPage {
  private readonly store = inject(StoriesStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'community/stories/write-a-story',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Write a story',
      description: 'Two pictures and five sentences are enough.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = guideDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.publish(draft);
      this.createdId.set(id);
    });
  }
}
