import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { VisualStore } from '@marketplace/merchandising/visual/data-access';
import { STEPS } from '../tag-shoppable-spots-steps';

/** Mark a thing in a picture, and link it to its listing. */
@Component({
  selector: 'merchandising-tag-shoppable-spots-page',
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
  templateUrl: './tag-shoppable-spots-page.html',
})
export class TagShoppableSpotsPage {
  private readonly store = inject(VisualStore);

  protected readonly flow = injectFormFlow(
    'merchandising/visual/tag-shoppable-spots',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Tag shoppable spots',
      description: 'Mark a thing in a picture, and link it to its listing.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('tag-shoppable-spots', this.flow.answers()),
    );
  }
}
