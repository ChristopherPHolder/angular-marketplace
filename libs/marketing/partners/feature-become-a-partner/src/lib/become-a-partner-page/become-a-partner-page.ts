import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { PartnersStore } from '@marketplace/marketing/partners/data-access';
import { STEPS } from '../become-a-partner-steps';
import { partnerDraftFrom } from '../partner-draft';

/** Tell us who you reach, and how. */
@Component({
  selector: 'marketing-become-a-partner-page',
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
  templateUrl: './become-a-partner-page.html',
})
export class BecomeAPartnerPage {
  private readonly store = inject(PartnersStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'marketing/partners/become-a-partner',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Become a partner',
      description: 'Tell us who you reach, and how.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = partnerDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
