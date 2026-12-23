import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DropOffStore } from '@marketplace/returns-center/drop-off/data-access';
import { STEPS } from '../add-a-drop-off-location-steps';

/** More places make returning painless. */
@Component({
  selector: 'returns-center-add-a-drop-off-location-page',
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
  templateUrl: './add-a-drop-off-location-page.html',
})
export class AddADropOffLocationPage {
  private readonly store = inject(DropOffStore);

  protected readonly flow = injectFormFlow(
    'returns-center/drop-off/add-a-drop-off-location',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a drop-off location',
      description: 'More places make returning painless.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-drop-off-location', this.flow.answers()),
    );
  }
}
