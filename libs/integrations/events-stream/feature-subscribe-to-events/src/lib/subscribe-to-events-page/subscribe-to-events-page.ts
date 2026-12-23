import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { EventsStreamStore } from '@marketplace/integrations/events-stream/data-access';
import { STEPS } from '../subscribe-to-events-steps';
import { webhookDraftFrom } from '../webhook-draft';

/** Give an address, and we call it when things happen. */
@Component({
  selector: 'integrations-subscribe-to-events-page',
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
  templateUrl: './subscribe-to-events-page.html',
})
export class SubscribeToEventsPage {
  private readonly store = inject(EventsStreamStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'integrations/events-stream/subscribe-to-events',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Subscribe to events',
      description: 'Give an address, and we call it when things happen.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = webhookDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
