import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TerritoryRulesStore } from '@marketplace/wholesale/territory-rules/data-access';
import { STEPS } from '../grant-a-territory-steps';

/** An exclusive region is a promise, so write down its limits. */
@Component({
  selector: 'wholesale-grant-a-territory-page',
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
  templateUrl: './grant-a-territory-page.html',
})
export class GrantATerritoryPage {
  private readonly store = inject(TerritoryRulesStore);

  protected readonly flow = injectFormFlow(
    'wholesale/territory-rules/grant-a-territory',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Grant a territory',
      description:
        'An exclusive region is a promise, so write down its limits.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('grant-a-territory', this.flow.answers()),
    );
  }
}
