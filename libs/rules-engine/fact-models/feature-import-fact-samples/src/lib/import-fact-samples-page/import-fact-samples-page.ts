import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FactModelsStore } from '@marketplace/rules-engine/fact-models/data-access';
import { STEPS } from '../import-fact-samples-steps';

/** Bring real examples to test rules against. */
@Component({
  selector: 'rules-engine-import-fact-samples-page',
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
  templateUrl: './import-fact-samples-page.html',
})
export class ImportFactSamplesPage {
  private readonly store = inject(FactModelsStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/fact-models/import-fact-samples',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Import fact samples',
      description: 'Bring real examples to test rules against.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('import-fact-samples', this.flow.answers()),
    );
  }
}
