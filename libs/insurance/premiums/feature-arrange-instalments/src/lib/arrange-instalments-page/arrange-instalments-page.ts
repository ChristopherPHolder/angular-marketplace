import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PremiumsStore } from '@marketplace/insurance/premiums/data-access';
import { STEPS } from '../arrange-instalments-steps';

/** Split a yearly premium into smaller parts. */
@Component({
  selector: 'insurance-arrange-instalments-page',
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
  templateUrl: './arrange-instalments-page.html',
})
export class ArrangeInstalmentsPage {
  private readonly store = inject(PremiumsStore);

  protected readonly flow = injectFormFlow(
    'insurance/premiums/arrange-instalments',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Arrange instalments',
      description: 'Split a yearly premium into smaller parts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('arrange-instalments', this.flow.answers()),
    );
  }
}
