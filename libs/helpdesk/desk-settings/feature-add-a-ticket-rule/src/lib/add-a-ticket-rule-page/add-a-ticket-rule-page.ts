import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { DeskSettingsStore } from '@marketplace/helpdesk/desk-settings/data-access';
import { STEPS } from '../add-a-ticket-rule-steps';
import { businessRuleDraftFrom } from '../business-rule-draft';

/** Set urgency or queue by itself when a ticket matches. */
@Component({
  selector: 'helpdesk-add-a-ticket-rule-page',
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
  templateUrl: './add-a-ticket-rule-page.html',
})
export class AddATicketRulePage {
  private readonly store = inject(DeskSettingsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'helpdesk/desk-settings/add-a-ticket-rule',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Add a ticket rule',
      description: 'Set urgency or queue by itself when a ticket matches.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = businessRuleDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
