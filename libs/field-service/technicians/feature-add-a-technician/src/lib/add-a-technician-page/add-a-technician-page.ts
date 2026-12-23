import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TechniciansStore } from '@marketplace/field-service/technicians/data-access';
import { STEPS } from '../add-a-technician-steps';

/** Set up a new colleague with their trades. */
@Component({
  selector: 'field-service-add-a-technician-page',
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
  templateUrl: './add-a-technician-page.html',
})
export class AddATechnicianPage {
  private readonly store = inject(TechniciansStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'field-service/technicians/add-a-technician',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a technician',
      description: 'Set up a new colleague with their trades.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-technician', this.flow.answers(), this.userId()),
    );
  }
}
