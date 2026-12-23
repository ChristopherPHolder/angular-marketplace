import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ABTestsStore } from '@marketplace/personalization/a-b-tests/data-access';
import { STEPS } from '../stop-a-test-early-steps';

/** Stop for harm or a fault, not for impatience. */
@Component({
  selector: 'personalization-stop-a-test-early-page',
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
  templateUrl: './stop-a-test-early-page.html',
})
export class StopATestEarlyPage {
  private readonly store = inject(ABTestsStore);

  protected readonly flow = injectFormFlow(
    'personalization/a-b-tests/stop-a-test-early',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Stop a test early',
      description: 'Stop for harm or a fault, not for impatience.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('stop-a-test-early', this.flow.answers()),
    );
  }
}
