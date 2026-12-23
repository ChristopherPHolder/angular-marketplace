import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PoliciesStore } from '@marketplace/returns-center/policies/data-access';
import { STEPS } from '../preview-a-policy-steps';

/** Read it as a buyer before it counts. */
@Component({
  selector: 'returns-center-preview-a-policy-page',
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
  templateUrl: './preview-a-policy-page.html',
})
export class PreviewAPolicyPage {
  private readonly store = inject(PoliciesStore);

  protected readonly flow = injectFormFlow(
    'returns-center/policies/preview-a-policy',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Preview a policy',
      description: 'Read it as a buyer before it counts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('preview-a-policy', this.flow.answers()),
    );
  }
}
