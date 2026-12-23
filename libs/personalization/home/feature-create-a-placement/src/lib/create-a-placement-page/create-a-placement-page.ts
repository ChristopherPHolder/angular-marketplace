import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/personalization/home/data-access';
import { STEPS } from '../create-a-placement-steps';

/** Pick a spot and who gets something special there. */
@Component({
  selector: 'personalization-create-a-placement-page',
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
  templateUrl: './create-a-placement-page.html',
})
export class CreateAPlacementPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'personalization/home/create-a-placement',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create a placement',
      description: 'Pick a spot and who gets something special there.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('create-a-placement', this.flow.answers()),
    );
  }
}
