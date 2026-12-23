import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DispatchStore } from '@marketplace/field-service/dispatch/data-access';
import { STEPS } from '../swap-technicians-steps';

/** Exchange two people's work for a day. */
@Component({
  selector: 'field-service-swap-technicians-page',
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
  templateUrl: './swap-technicians-page.html',
})
export class SwapTechniciansPage {
  private readonly store = inject(DispatchStore);

  protected readonly flow = injectFormFlow(
    'field-service/dispatch/swap-technicians',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Swap technicians',
      description: 'Exchange two people’s work for a day.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('swap-technicians', this.flow.answers()),
    );
  }
}
