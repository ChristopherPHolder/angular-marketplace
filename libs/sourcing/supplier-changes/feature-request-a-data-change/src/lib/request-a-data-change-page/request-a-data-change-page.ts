import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SupplierChangesStore } from '@marketplace/sourcing/supplier-changes/data-access';
import { STEPS } from '../request-a-data-change-steps';

/** Change an address, contact or bank detail. */
@Component({
  selector: 'sourcing-request-a-data-change-page',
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
  templateUrl: './request-a-data-change-page.html',
})
export class RequestADataChangePage {
  private readonly store = inject(SupplierChangesStore);

  protected readonly flow = injectFormFlow(
    'sourcing/supplier-changes/request-a-data-change',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a data change',
      description: 'Change an address, contact or bank detail.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-data-change', this.flow.answers()),
    );
  }
}
