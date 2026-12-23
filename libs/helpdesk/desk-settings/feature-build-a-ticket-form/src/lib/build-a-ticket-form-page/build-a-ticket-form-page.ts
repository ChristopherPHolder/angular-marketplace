import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DeskSettingsStore } from '@marketplace/helpdesk/desk-settings/data-access';
import { STEPS } from '../build-a-ticket-form-steps';

/** Ask the right questions before the ticket is opened. */
@Component({
  selector: 'helpdesk-build-a-ticket-form-page',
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
  templateUrl: './build-a-ticket-form-page.html',
})
export class BuildATicketFormPage {
  private readonly store = inject(DeskSettingsStore);

  protected readonly flow = injectFormFlow(
    'helpdesk/desk-settings/build-a-ticket-form',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Build a ticket form',
      description: 'Ask the right questions before the ticket is opened.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('build-a-ticket-form', this.flow.answers()),
    );
  }
}
