import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AgentsStore } from '@marketplace/helpdesk/agents/data-access';
import { STEPS } from '../invite-an-agent-steps';

/** Bring a new colleague to the desk. */
@Component({
  selector: 'helpdesk-invite-an-agent-page',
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
  templateUrl: './invite-an-agent-page.html',
})
export class InviteAnAgentPage {
  private readonly store = inject(AgentsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'helpdesk/agents/invite-an-agent',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Invite an agent',
      description: 'Bring a new colleague to the desk.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('invite-an-agent', this.flow.answers(), this.userId()),
    );
  }
}
