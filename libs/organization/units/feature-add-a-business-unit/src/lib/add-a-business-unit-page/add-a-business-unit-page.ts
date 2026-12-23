import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { UnitsStore } from '@marketplace/organization/units/data-access';
import { STEPS } from '../add-a-business-unit-steps';

/** Create a department, site or cost centre. */
@Component({
  selector: 'organization-add-a-business-unit-page',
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
  templateUrl: './add-a-business-unit-page.html',
})
export class AddABusinessUnitPage {
  private readonly store = inject(UnitsStore);

  protected readonly flow = injectFormFlow(
    'organization/units/add-a-business-unit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a business unit',
      description: 'Create a department, site or cost centre.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-business-unit', this.flow.answers()),
    );
  }
}
