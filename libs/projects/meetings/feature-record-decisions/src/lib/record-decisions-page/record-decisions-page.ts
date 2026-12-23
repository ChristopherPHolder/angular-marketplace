import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MeetingsStore } from '@marketplace/projects/meetings/data-access';
import { STEPS } from '../record-decisions-steps';

/** Write down what was settled and who acts. */
@Component({
  selector: 'projects-record-decisions-page',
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
  templateUrl: './record-decisions-page.html',
})
export class RecordDecisionsPage {
  private readonly store = inject(MeetingsStore);

  protected readonly flow = injectFormFlow(
    'projects/meetings/record-decisions',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record decisions',
      description: 'Write down what was settled and who acts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-decisions', this.flow.answers()),
    );
  }
}
