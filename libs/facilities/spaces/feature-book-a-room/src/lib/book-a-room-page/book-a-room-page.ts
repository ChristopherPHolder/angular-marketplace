import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SpacesStore } from '@marketplace/facilities/spaces/data-access';
import { STEPS } from '../book-a-room-steps';

/** Find a free room for your meeting. */
@Component({
  selector: 'facilities-book-a-room-page',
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
  templateUrl: './book-a-room-page.html',
})
export class BookARoomPage {
  private readonly store = inject(SpacesStore);

  protected readonly flow = injectFormFlow(
    'facilities/spaces/book-a-room',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Book a room',
      description: 'Find a free room for your meeting.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('book-a-room', this.flow.answers()),
    );
  }
}
