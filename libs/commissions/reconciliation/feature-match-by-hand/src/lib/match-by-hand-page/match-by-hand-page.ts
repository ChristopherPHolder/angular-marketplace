import { Component, inject } from '@angular/core';
import { ReconciliationStore } from '@marketplace/commissions/reconciliation/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../match-by-hand-steps';

/** When the reference is mangled, you decide. */
@Component({
  selector: 'commissions-match-by-hand-page',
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
  templateUrl: './match-by-hand-page.html',
})
export class MatchByHandPage {
  private readonly store = inject(ReconciliationStore);

  protected readonly flow = injectFormFlow(
    'commissions/reconciliation/match-by-hand',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Match by hand',
      description: 'When the reference is mangled, you decide.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('match-by-hand', this.flow.answers()),
    );
  }
}
