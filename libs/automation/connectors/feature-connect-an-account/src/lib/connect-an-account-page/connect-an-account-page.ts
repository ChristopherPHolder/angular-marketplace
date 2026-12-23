import { Component, inject, signal } from '@angular/core';
import { ConnectorsStore } from '@marketplace/automation/connectors/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../connect-an-account-steps';
import { sourceConnectionDraftFrom } from '../source-connection-draft';

/** Say which system, where it is, and how often to ask. */
@Component({
  selector: 'automation-connect-an-account-page',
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
  templateUrl: './connect-an-account-page.html',
})
export class ConnectAnAccountPage {
  private readonly store = inject(ConnectorsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'automation/connectors/connect-an-account',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Connect an account',
      description: 'Say which system, where it is, and how often to ask.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = sourceConnectionDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.connect(draft);
      this.createdId.set(id);
    });
  }
}
