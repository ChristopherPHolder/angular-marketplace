import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DemandStore } from '@marketplace/planning/demand/data-access';
import { STEPS } from '../add-an-event-effect-steps';

/** Holidays, campaigns and fairs move demand. */
@Component({
  selector: 'planning-add-an-event-effect-page',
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
  templateUrl: './add-an-event-effect-page.html',
})
export class AddAnEventEffectPage {
  private readonly store = inject(DemandStore);

  protected readonly flow = injectFormFlow(
    'planning/demand/add-an-event-effect',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add an event effect',
      description: 'Holidays, campaigns and fairs move demand.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-an-event-effect', this.flow.answers()),
    );
  }
}
