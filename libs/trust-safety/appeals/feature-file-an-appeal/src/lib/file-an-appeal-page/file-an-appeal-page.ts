import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AppealsStore } from '@marketplace/trust-safety/appeals/data-access';
import { STEPS } from '../file-an-appeal-steps';

/** Tell us why the decision was wrong. */
@Component({
  selector: 'trust-safety-file-an-appeal-page',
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
  templateUrl: './file-an-appeal-page.html',
})
export class FileAnAppealPage {
  private readonly store = inject(AppealsStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'trust-safety/appeals/file-an-appeal',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'File an appeal',
      description: 'Tell us why the decision was wrong.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('file-an-appeal', this.flow.answers(), this.caseId()),
    );
  }
}
