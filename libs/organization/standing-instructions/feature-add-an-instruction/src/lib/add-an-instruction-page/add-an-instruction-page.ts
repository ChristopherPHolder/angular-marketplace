import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StandingInstructionsStore } from '@marketplace/organization/standing-instructions/data-access';
import { STEPS } from '../add-an-instruction-steps';

/** Write once what you want on every delivery. */
@Component({
  selector: 'organization-add-an-instruction-page',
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
  templateUrl: './add-an-instruction-page.html',
})
export class AddAnInstructionPage {
  private readonly store = inject(StandingInstructionsStore);

  protected readonly flow = injectFormFlow(
    'organization/standing-instructions/add-an-instruction',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add an instruction',
      description: 'Write once what you want on every delivery.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-an-instruction', this.flow.answers()),
    );
  }
}
