import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { NegotiationStore } from '@marketplace/documents/negotiation/data-access';
import { STEPS } from '../suggest-a-change-steps';

/** Show the old words, write yours, and say why. */
@Component({
  selector: 'documents-suggest-a-change-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './suggest-a-change-page.html',
})
export class SuggestAChangePage {
  private readonly store = inject(NegotiationStore);

  protected readonly flow = injectFormFlow(
    'documents/negotiation/suggest-a-change',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Suggest a change',
      description: 'Show the old words, write yours, and say why.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('suggest-a-change', this.flow.answers()),
    );
  }
}
