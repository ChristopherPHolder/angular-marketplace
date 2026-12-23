import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { FactModelsStore } from '@marketplace/rules-engine/fact-models/data-access';
import { STEPS } from '../define-a-fact-type-steps';

/** Describe a kind of fact once, so every rule means the same. */
@Component({
  selector: 'rules-engine-define-a-fact-type-page',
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
  templateUrl: './define-a-fact-type-page.html',
})
export class DefineAFactTypePage {
  private readonly store = inject(FactModelsStore);

  protected readonly flow = injectFormFlow(
    'rules-engine/fact-models/define-a-fact-type',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Define a fact type',
      description:
        'Describe a kind of fact once, so every rule means the same.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('define-a-fact-type', this.flow.answers()),
    );
  }
}
