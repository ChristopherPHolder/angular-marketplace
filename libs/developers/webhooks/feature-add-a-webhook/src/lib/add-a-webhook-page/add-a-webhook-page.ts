import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { WebhooksStore } from '@marketplace/developers/webhooks/data-access';
import { STEPS } from '../add-a-webhook-steps';
import { webhookDraftFrom } from '../webhook-draft';

/** An address of yours, and what should be sent there. */
@Component({
  selector: 'developers-add-a-webhook-page',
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
  templateUrl: './add-a-webhook-page.html',
})
export class AddAWebhookPage {
  private readonly store = inject(WebhooksStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'developers/webhooks/add-a-webhook',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Add a webhook',
      description: 'An address of yours, and what should be sent there.',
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
