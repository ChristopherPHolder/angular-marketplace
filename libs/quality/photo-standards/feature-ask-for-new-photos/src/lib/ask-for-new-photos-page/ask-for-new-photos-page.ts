import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PhotoStandardsStore } from '@marketplace/quality/photo-standards/data-access';
import { STEPS } from '../ask-for-new-photos-steps';

/** Ask a seller to take better pictures. */
@Component({
  selector: 'quality-ask-for-new-photos-page',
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
  templateUrl: './ask-for-new-photos-page.html',
})
export class AskForNewPhotosPage {
  private readonly store = inject(PhotoStandardsStore);

  protected readonly flow = injectFormFlow(
    'quality/photo-standards/ask-for-new-photos',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Ask for new photos',
      description: 'Ask a seller to take better pictures.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('ask-for-new-photos', this.flow.answers()),
    );
  }
}
