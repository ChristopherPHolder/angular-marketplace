import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CrossSellStore } from '@marketplace/merchandising/cross-sell/data-access';
import { STEPS } from '../import-pairings-steps';

/** Bring pairings from a spreadsheet instead of typing each. */
@Component({
  selector: 'merchandising-import-pairings-page',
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
  templateUrl: './import-pairings-page.html',
})
export class ImportPairingsPage {
  private readonly store = inject(CrossSellStore);

  protected readonly flow = injectFormFlow(
    'merchandising/cross-sell/import-pairings',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Import pairings',
      description: 'Bring pairings from a spreadsheet instead of typing each.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('import-pairings', this.flow.answers()),
    );
  }
}
