import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AnnouncementsDeskStore } from '@marketplace/seller-relations/announcements-desk/data-access';
import { STEPS } from '../target-sellers-steps';

/** Send news only to those it concerns. */
@Component({
  selector: 'seller-relations-target-sellers-page',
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
  templateUrl: './target-sellers-page.html',
})
export class TargetSellersPage {
  private readonly store = inject(AnnouncementsDeskStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/announcements-desk/target-sellers',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Target sellers',
      description: 'Send news only to those it concerns.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('target-sellers', this.flow.answers()),
    );
  }
}
