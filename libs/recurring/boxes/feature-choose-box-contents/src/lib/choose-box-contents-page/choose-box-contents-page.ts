import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BoxesStore } from '@marketplace/recurring/boxes/data-access';
import { STEPS } from '../choose-box-contents-steps';

/** Swap an item before the deadline. */
@Component({
  selector: 'recurring-choose-box-contents-page',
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
  templateUrl: './choose-box-contents-page.html',
})
export class ChooseBoxContentsPage {
  private readonly store = inject(BoxesStore);

  protected readonly flow = injectFormFlow(
    'recurring/boxes/choose-box-contents',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Choose box contents',
      description: 'Swap an item before the deadline.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('choose-box-contents', this.flow.answers()),
    );
  }
}
