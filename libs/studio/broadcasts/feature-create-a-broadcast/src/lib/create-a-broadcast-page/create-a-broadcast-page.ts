import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { BroadcastsStore } from '@marketplace/studio/broadcasts/data-access';
import { STEPS } from '../create-a-broadcast-steps';
import { notificationDraftFrom } from '../notification-draft';

/** Say one thing, and say why it matters today. */
@Component({
  selector: 'studio-create-a-broadcast-page',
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
  templateUrl: './create-a-broadcast-page.html',
})
export class CreateABroadcastPage {
  private readonly store = inject(BroadcastsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'studio/broadcasts/create-a-broadcast',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create a broadcast',
      description: 'Say one thing, and say why it matters today.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    const draft = notificationDraftFrom(this.flow.answers(), {
      personId: this.session.user()?.id ?? '',
    });
    return this.flow.send(() => this.store.announce(draft));
  }
}
