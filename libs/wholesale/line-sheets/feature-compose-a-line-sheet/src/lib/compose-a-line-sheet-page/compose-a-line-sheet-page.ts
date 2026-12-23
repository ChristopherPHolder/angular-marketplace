import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LineSheetsStore } from '@marketplace/wholesale/line-sheets/data-access';
import { STEPS } from '../compose-a-line-sheet-steps';

/** Pick a range and decide what dealers see. */
@Component({
  selector: 'wholesale-compose-a-line-sheet-page',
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
  templateUrl: './compose-a-line-sheet-page.html',
})
export class ComposeALineSheetPage {
  private readonly store = inject(LineSheetsStore);

  protected readonly flow = injectFormFlow(
    'wholesale/line-sheets/compose-a-line-sheet',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Compose a line sheet',
      description: 'Pick a range and decide what dealers see.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('compose-a-line-sheet', this.flow.answers()),
    );
  }
}
