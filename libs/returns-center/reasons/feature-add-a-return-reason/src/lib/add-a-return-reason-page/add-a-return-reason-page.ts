import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ReasonsStore } from '@marketplace/returns-center/reasons/data-access';
import { STEPS } from '../add-a-return-reason-steps';

/** A good list of reasons tells what to fix. */
@Component({
  selector: 'returns-center-add-a-return-reason-page',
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
  templateUrl: './add-a-return-reason-page.html',
})
export class AddAReturnReasonPage {
  private readonly store = inject(ReasonsStore);

  protected readonly flow = injectFormFlow(
    'returns-center/reasons/add-a-return-reason',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a return reason',
      description: 'A good list of reasons tells what to fix.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-return-reason', this.flow.answers()),
    );
  }
}
