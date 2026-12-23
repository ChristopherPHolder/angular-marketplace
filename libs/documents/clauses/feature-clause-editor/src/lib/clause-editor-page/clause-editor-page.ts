import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ClausesStore } from '@marketplace/documents/clauses/data-access';
import { STEPS } from '../clause-editor-steps';

/** One part of a contract, written so anybody understands it. */
@Component({
  selector: 'documents-clause-editor-page',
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
  templateUrl: './clause-editor-page.html',
})
export class ClauseEditorPage {
  private readonly store = inject(ClausesStore);

  protected readonly flow = injectFormFlow(
    'documents/clauses/clause-editor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Clause editor',
      description: 'One part of a contract, written so anybody understands it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('clause-editor', this.flow.answers()),
    );
  }
}
