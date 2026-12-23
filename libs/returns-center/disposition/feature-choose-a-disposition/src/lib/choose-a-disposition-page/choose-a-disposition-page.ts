import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DispositionStore } from '@marketplace/returns-center/disposition/data-access';
import { STEPS } from '../choose-a-disposition-steps';

/** Resell, repair, give or throw away. */
@Component({
  selector: 'returns-center-choose-a-disposition-page',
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
  templateUrl: './choose-a-disposition-page.html',
})
export class ChooseADispositionPage {
  private readonly store = inject(DispositionStore);

  protected readonly flow = injectFormFlow(
    'returns-center/disposition/choose-a-disposition',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Choose a disposition',
      description: 'Resell, repair, give or throw away.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('choose-a-disposition', this.flow.answers()),
    );
  }
}
