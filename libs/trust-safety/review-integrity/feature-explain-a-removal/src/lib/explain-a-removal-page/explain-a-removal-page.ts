import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ReviewIntegrityStore } from '@marketplace/trust-safety/review-integrity/data-access';
import { STEPS } from '../explain-a-removal-steps';

/** Say which rule applied and show the facts. */
@Component({
  selector: 'trust-safety-explain-a-removal-page',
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
  templateUrl: './explain-a-removal-page.html',
})
export class ExplainARemovalPage {
  private readonly store = inject(ReviewIntegrityStore);

  protected readonly flow = injectFormFlow(
    'trust-safety/review-integrity/explain-a-removal',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Explain a removal',
      description: 'Say which rule applied and show the facts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('explain-a-removal', this.flow.answers()),
    );
  }
}
