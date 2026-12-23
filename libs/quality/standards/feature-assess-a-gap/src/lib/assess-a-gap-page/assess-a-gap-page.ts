import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StandardsStore } from '@marketplace/quality/standards/data-access';
import { STEPS } from '../assess-a-gap-steps';

/** Compare what we do with what the standard asks. */
@Component({
  selector: 'quality-assess-a-gap-page',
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
  templateUrl: './assess-a-gap-page.html',
})
export class AssessAGapPage {
  private readonly store = inject(StandardsStore);

  protected readonly flow = injectFormFlow(
    'quality/standards/assess-a-gap',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assess a gap',
      description: 'Compare what we do with what the standard asks.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assess-a-gap', this.flow.answers()),
    );
  }
}
