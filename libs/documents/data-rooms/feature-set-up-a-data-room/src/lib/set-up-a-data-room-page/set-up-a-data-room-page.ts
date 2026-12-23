import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DataRoomsStore } from '@marketplace/documents/data-rooms/data-access';
import { STEPS } from '../set-up-a-data-room-steps';

/** What goes in, who may look, and until when. */
@Component({
  selector: 'documents-set-up-a-data-room-page',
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
  templateUrl: './set-up-a-data-room-page.html',
})
export class SetUpADataRoomPage {
  private readonly store = inject(DataRoomsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'documents/data-rooms/set-up-a-data-room',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set up a data room',
      description: 'What goes in, who may look, and until when.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-up-a-data-room', this.flow.answers(), this.userId()),
    );
  }
}
