import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AnnouncementsDeskStore } from '@marketplace/seller-relations/announcements-desk/data-access';
import { STEPS } from '../write-a-seller-bulletin-steps';

/** One clear message with one thing to do. */
@Component({
  selector: 'seller-relations-write-a-seller-bulletin-page',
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
  templateUrl: './write-a-seller-bulletin-page.html',
})
export class WriteASellerBulletinPage {
  private readonly store = inject(AnnouncementsDeskStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/announcements-desk/write-a-seller-bulletin',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Write a seller bulletin',
      description: 'One clear message with one thing to do.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('write-a-seller-bulletin', this.flow.answers()),
    );
  }
}
