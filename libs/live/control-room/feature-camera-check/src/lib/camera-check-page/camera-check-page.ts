import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ControlRoomStore } from '@marketplace/live/control-room/data-access';
import { STEPS } from '../camera-check-steps';

/** Check the camera and the sound before anybody watches. */
@Component({
  selector: 'live-camera-check-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './camera-check-page.html',
})
export class CameraCheckPage {
  private readonly store = inject(ControlRoomStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'live/control-room/camera-check',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Camera check',
      description: 'Check the camera and the sound before anybody watches.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('camera-check', this.flow.answers(), this.listingId()),
    );
  }
}
