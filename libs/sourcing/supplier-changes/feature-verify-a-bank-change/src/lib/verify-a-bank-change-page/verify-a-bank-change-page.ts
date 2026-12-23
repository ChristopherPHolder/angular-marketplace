import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupplierChangesStore } from '@marketplace/sourcing/supplier-changes/data-access';
import { STEPS } from '../verify-a-bank-change-steps';

/** Call a known contact and confirm the new account. */
@Component({
  selector: 'sourcing-verify-a-bank-change-page',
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
  templateUrl: './verify-a-bank-change-page.html',
})
export class VerifyABankChangePage {
  private readonly store = inject(SupplierChangesStore);

  protected readonly flow = injectFormFlow(
    'sourcing/supplier-changes/verify-a-bank-change',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Verify a bank change',
      description: 'Call a known contact and confirm the new account.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('verify-a-bank-change', this.flow.answers()),
    );
  }
}
