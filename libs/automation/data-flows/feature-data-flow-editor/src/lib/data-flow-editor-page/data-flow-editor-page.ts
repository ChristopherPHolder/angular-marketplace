import { Component, inject } from '@angular/core';
import { DataFlowsStore } from '@marketplace/automation/data-flows/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../data-flow-editor-steps';

/** From one system to another, with what to change on the way. */
@Component({
  selector: 'automation-data-flow-editor-page',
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
  templateUrl: './data-flow-editor-page.html',
})
export class DataFlowEditorPage {
  private readonly store = inject(DataFlowsStore);

  protected readonly flow = injectFormFlow(
    'automation/data-flows/data-flow-editor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Data flow editor',
      description:
        'From one system to another, with what to change on the way.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('data-flow-editor', this.flow.answers()),
    );
  }
}
