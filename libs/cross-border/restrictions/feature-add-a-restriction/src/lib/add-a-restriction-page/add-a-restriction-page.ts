import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { RestrictionsStore } from '@marketplace/cross-border/restrictions/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../add-a-restriction-steps';

/** Stop a sale before it becomes a problem. */
@Component({
  selector: 'cross-border-add-a-restriction-page',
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
  templateUrl: './add-a-restriction-page.html',
})
export class AddARestrictionPage {
  private readonly store = inject(RestrictionsStore);

  protected readonly flow = injectFormFlow(
    'cross-border/restrictions/add-a-restriction',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a restriction',
      description: 'Stop a sale before it becomes a problem.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-restriction', this.flow.answers()),
    );
  }
}
