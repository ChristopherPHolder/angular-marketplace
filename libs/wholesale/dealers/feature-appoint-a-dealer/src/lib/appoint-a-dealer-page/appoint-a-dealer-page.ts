import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { DealersStore } from '@marketplace/wholesale/dealers/data-access';
import { STEPS } from '../appoint-a-dealer-steps';
import { companyDraftFrom } from '../company-draft';

/** Name the business and who looks after it. */
@Component({
  selector: 'wholesale-appoint-a-dealer-page',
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
  templateUrl: './appoint-a-dealer-page.html',
})
export class AppointADealerPage {
  private readonly store = inject(DealersStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'wholesale/dealers/appoint-a-dealer',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Appoint a dealer',
      description: 'Name the business and who looks after it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = companyDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
