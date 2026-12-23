import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ErpStore } from '@marketplace/integrations/erp/data-access';
import { STEPS } from '../map-accounts-for-posting-steps';

/** Revenue, tax and fees each need their account. */
@Component({
  selector: 'integrations-map-accounts-for-posting-page',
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
  templateUrl: './map-accounts-for-posting-page.html',
})
export class MapAccountsForPostingPage {
  private readonly store = inject(ErpStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'integrations/erp/map-accounts-for-posting',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Map accounts for posting',
      description: 'Revenue, tax and fees each need their account.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'map-accounts-for-posting',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
