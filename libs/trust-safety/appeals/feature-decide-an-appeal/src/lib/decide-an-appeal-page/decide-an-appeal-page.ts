import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AppealsStore } from '@marketplace/trust-safety/appeals/data-access';
import { STEPS } from '../decide-an-appeal-steps';

/** Look at it fresh before you confirm or reverse. */
@Component({
  selector: 'trust-safety-decide-an-appeal-page',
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
  templateUrl: './decide-an-appeal-page.html',
})
export class DecideAnAppealPage {
  private readonly store = inject(AppealsStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'trust-safety/appeals/decide-an-appeal',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Decide an appeal',
      description: 'Look at it fresh before you confirm or reverse.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('decide-an-appeal', this.flow.answers(), this.caseId()),
    );
  }
}
