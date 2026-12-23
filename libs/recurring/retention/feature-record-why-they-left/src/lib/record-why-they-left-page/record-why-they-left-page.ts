import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RetentionStore } from '@marketplace/recurring/retention/data-access';
import { STEPS } from '../record-why-they-left-steps';

/** Note the real reason while it is known. */
@Component({
  selector: 'recurring-record-why-they-left-page',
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
  templateUrl: './record-why-they-left-page.html',
})
export class RecordWhyTheyLeftPage {
  private readonly store = inject(RetentionStore);

  protected readonly flow = injectFormFlow(
    'recurring/retention/record-why-they-left',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record why they left',
      description: 'Note the real reason while it is known.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-why-they-left', this.flow.answers()),
    );
  }
}
