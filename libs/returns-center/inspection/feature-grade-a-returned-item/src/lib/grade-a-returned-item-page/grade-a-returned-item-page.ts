import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { InspectionStore } from '@marketplace/returns-center/inspection/data-access';
import { STEPS } from '../grade-a-returned-item-steps';

/** Look, test, decide. */
@Component({
  selector: 'returns-center-grade-a-returned-item-page',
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
  templateUrl: './grade-a-returned-item-page.html',
})
export class GradeAReturnedItemPage {
  private readonly store = inject(InspectionStore);

  protected readonly flow = injectFormFlow(
    'returns-center/inspection/grade-a-returned-item',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Grade a returned item',
      description: 'Look, test, decide.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('grade-a-returned-item', this.flow.answers()),
    );
  }
}
