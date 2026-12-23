import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { TranslationsStore } from '@marketplace/cross-border/translations/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../edit-a-glossary-term-steps';

/** Say once how a word is rendered. */
@Component({
  selector: 'cross-border-edit-a-glossary-term-page',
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
  templateUrl: './edit-a-glossary-term-page.html',
})
export class EditAGlossaryTermPage {
  private readonly store = inject(TranslationsStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'cross-border/translations/edit-a-glossary-term',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Edit a glossary term',
      description: 'Say once how a word is rendered.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'edit-a-glossary-term',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
