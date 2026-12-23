import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PoliciesStore } from '@marketplace/returns-center/policies/data-access';
import { STEPS } from '../write-a-return-policy-steps';

/** Say in plain words what a buyer can expect. */
@Component({
  selector: 'returns-center-write-a-return-policy-page',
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
  templateUrl: './write-a-return-policy-page.html',
})
export class WriteAReturnPolicyPage {
  private readonly store = inject(PoliciesStore);

  protected readonly flow = injectFormFlow(
    'returns-center/policies/write-a-return-policy',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write a return policy',
      description: 'Say in plain words what a buyer can expect.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('write-a-return-policy', this.flow.answers()),
    );
  }
}
