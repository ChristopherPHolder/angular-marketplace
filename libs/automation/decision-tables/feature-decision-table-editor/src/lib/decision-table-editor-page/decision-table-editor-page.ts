import { Component, inject } from '@angular/core';
import { DecisionTablesStore } from '@marketplace/automation/decision-tables/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../decision-table-editor-steps';

/** One question, the cases, and what follows from each. */
@Component({
  selector: 'automation-decision-table-editor-page',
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
  templateUrl: './decision-table-editor-page.html',
})
export class DecisionTableEditorPage {
  private readonly store = inject(DecisionTablesStore);

  protected readonly flow = injectFormFlow(
    'automation/decision-tables/decision-table-editor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Decision table editor',
      description: 'One question, the cases, and what follows from each.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('decision-table-editor', this.flow.answers()),
    );
  }
}
