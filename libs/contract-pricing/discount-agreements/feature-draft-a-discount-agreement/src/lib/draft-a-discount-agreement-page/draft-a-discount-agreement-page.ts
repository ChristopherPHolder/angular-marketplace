import { Component, inject, signal } from '@angular/core';
import { DiscountAgreementsStore } from '@marketplace/contract-pricing/discount-agreements/data-access';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { contractDraftFrom } from '../contract-draft';
import { STEPS } from '../draft-a-discount-agreement-steps';

/** Put a promised discount on paper. */
@Component({
  selector: 'contract-pricing-draft-a-discount-agreement-page',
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
  templateUrl: './draft-a-discount-agreement-page.html',
})
export class DraftADiscountAgreementPage {
  private readonly store = inject(DiscountAgreementsStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  protected readonly flow = injectFormFlow(
    'contract-pricing/discount-agreements/draft-a-discount-agreement',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Draft a discount agreement',
      description: 'Put a promised discount on paper.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = contractDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
        currency: this.market.configuration().currency,
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
