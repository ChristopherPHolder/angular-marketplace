import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { SellerSupportStore } from '@marketplace/seller-success/seller-support/data-access';
import { caseDraftFrom } from '../case-draft';
import { STEPS } from '../open-a-support-case-steps';

/** Tell us what went wrong. */
@Component({
  selector: 'seller-success-open-a-support-case-page',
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
  templateUrl: './open-a-support-case-page.html',
})
export class OpenASupportCasePage {
  private readonly store = inject(SellerSupportStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'seller-success/seller-support/open-a-support-case',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Open a support case',
      description: 'Tell us what went wrong.',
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
