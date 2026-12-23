import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DropOffStore } from '@marketplace/returns-center/drop-off/data-access';
import { STEPS } from '../schedule-a-collection-steps';

/** Empty a full counter before it overflows. */
@Component({
  selector: 'returns-center-schedule-a-collection-page',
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
  templateUrl: './schedule-a-collection-page.html',
})
export class ScheduleACollectionPage {
  private readonly store = inject(DropOffStore);

  protected readonly flow = injectFormFlow(
    'returns-center/drop-off/schedule-a-collection',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Schedule a collection',
      description: 'Empty a full counter before it overflows.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('schedule-a-collection', this.flow.answers()),
    );
  }
}
