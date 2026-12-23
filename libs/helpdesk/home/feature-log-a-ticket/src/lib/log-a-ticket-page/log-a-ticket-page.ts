import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/helpdesk/home/data-access';
import { caseDraftFrom } from '../case-draft';
import { STEPS } from '../log-a-ticket-steps';

/** Write down a request that came by phone or in person. */
@Component({
  selector: 'helpdesk-log-a-ticket-page',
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
  templateUrl: './log-a-ticket-page.html',
})
export class LogATicketPage {
  private readonly store = inject(HomeStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow('helpdesk/home/log-a-ticket', STEPS);
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Log a ticket',
      description: 'Write down a request that came by phone or in person.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = caseDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.open(draft);
      this.createdId.set(id);
    });
  }
}
