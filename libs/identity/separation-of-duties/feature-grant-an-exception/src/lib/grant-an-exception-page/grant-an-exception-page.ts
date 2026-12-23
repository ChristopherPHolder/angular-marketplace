import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SeparationOfDutiesStore } from '@marketplace/identity/separation-of-duties/data-access';
import { STEPS } from '../grant-an-exception-steps';

/** Small teams need exceptions. Keep them short. */
@Component({
  selector: 'identity-grant-an-exception-page',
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
  templateUrl: './grant-an-exception-page.html',
})
export class GrantAnExceptionPage {
  private readonly store = inject(SeparationOfDutiesStore);

  protected readonly flow = injectFormFlow(
    'identity/separation-of-duties/grant-an-exception',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Grant an exception',
      description: 'Small teams need exceptions. Keep them short.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('grant-an-exception', this.flow.answers()),
    );
  }
}
