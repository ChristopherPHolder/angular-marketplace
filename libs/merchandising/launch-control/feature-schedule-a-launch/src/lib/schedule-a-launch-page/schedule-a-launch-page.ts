import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LaunchControlStore } from '@marketplace/merchandising/launch-control/data-access';
import { STEPS } from '../schedule-a-launch-steps';

/** Pick the minute, and what goes on sale then. */
@Component({
  selector: 'merchandising-schedule-a-launch-page',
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
  templateUrl: './schedule-a-launch-page.html',
})
export class ScheduleALaunchPage {
  private readonly store = inject(LaunchControlStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'merchandising/launch-control/schedule-a-launch',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Schedule a launch',
      description: 'Pick the minute, and what goes on sale then.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'schedule-a-launch',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
