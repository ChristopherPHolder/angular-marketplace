import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StatementsPackStore } from '@marketplace/reporting/statements-pack/data-access';
import { STEPS } from '../add-commentary-steps';

/** Numbers need a sentence about why. */
@Component({
  selector: 'reporting-add-commentary-page',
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
  templateUrl: './add-commentary-page.html',
})
export class AddCommentaryPage {
  private readonly store = inject(StatementsPackStore);

  protected readonly flow = injectFormFlow(
    'reporting/statements-pack/add-commentary',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add commentary',
      description: 'Numbers need a sentence about why.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-commentary', this.flow.answers()),
    );
  }
}
