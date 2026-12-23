import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BuildingIncidentsStore } from '@marketplace/facilities/building-incidents/data-access';
import { STEPS } from '../record-a-follow-up-steps';

/** Note what was done afterwards. */
@Component({
  selector: 'facilities-record-a-follow-up-page',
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
  templateUrl: './record-a-follow-up-page.html',
})
export class RecordAFollowUpPage {
  private readonly store = inject(BuildingIncidentsStore);

  protected readonly flow = injectFormFlow(
    'facilities/building-incidents/record-a-follow-up',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record a follow-up',
      description: 'Note what was done afterwards.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-a-follow-up', this.flow.answers()),
    );
  }
}
