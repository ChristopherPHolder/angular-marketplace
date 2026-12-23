import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/integrations/home/data-access';
import { STEPS } from '../rotate-credentials-steps';

/** Change keys before they expire, without a gap. */
@Component({
  selector: 'integrations-rotate-credentials-page',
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
  templateUrl: './rotate-credentials-page.html',
})
export class RotateCredentialsPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'integrations/home/rotate-credentials',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Rotate credentials',
      description: 'Change keys before they expire, without a gap.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('rotate-credentials', this.flow.answers()),
    );
  }
}
