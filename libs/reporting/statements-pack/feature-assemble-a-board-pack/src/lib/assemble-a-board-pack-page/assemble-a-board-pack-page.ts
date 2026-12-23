import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { StatementsPackStore } from '@marketplace/reporting/statements-pack/data-access';
import { STEPS } from '../assemble-a-board-pack-steps';

/** Collect the figures and words for one meeting. */
@Component({
  selector: 'reporting-assemble-a-board-pack-page',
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
  templateUrl: './assemble-a-board-pack-page.html',
})
export class AssembleABoardPackPage {
  private readonly store = inject(StatementsPackStore);

  protected readonly flow = injectFormFlow(
    'reporting/statements-pack/assemble-a-board-pack',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assemble a board pack',
      description: 'Collect the figures and words for one meeting.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assemble-a-board-pack', this.flow.answers()),
    );
  }
}
