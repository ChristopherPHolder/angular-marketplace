import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AcademyStore } from '@marketplace/seller-success/academy/data-access';
import { STEPS } from '../rate-a-lesson-steps';

/** Say whether a lesson helped. */
@Component({
  selector: 'seller-success-rate-a-lesson-page',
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
  templateUrl: './rate-a-lesson-page.html',
})
export class RateALessonPage {
  private readonly store = inject(AcademyStore);

  protected readonly flow = injectFormFlow(
    'seller-success/academy/rate-a-lesson',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Rate a lesson',
      description: 'Say whether a lesson helped.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('rate-a-lesson', this.flow.answers()),
    );
  }
}
