import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SynonymsStore } from '@marketplace/merchandising/synonyms/data-access';
import { STEPS } from '../add-synonyms-steps';

/** Tell the search that a sofa and a couch are one thing. */
@Component({
  selector: 'merchandising-add-synonyms-page',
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
  templateUrl: './add-synonyms-page.html',
})
export class AddSynonymsPage {
  private readonly store = inject(SynonymsStore);

  protected readonly flow = injectFormFlow(
    'merchandising/synonyms/add-synonyms',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add synonyms',
      description: 'Tell the search that a sofa and a couch are one thing.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-synonyms', this.flow.answers()),
    );
  }
}
