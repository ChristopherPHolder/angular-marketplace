import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HostsStore } from '@marketplace/live/hosts/data-access';
import { STEPS } from '../become-a-host-steps';

/** Tell us what you would sell, and how you talk about it. */
@Component({
  selector: 'live-become-a-host-page',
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
  templateUrl: './become-a-host-page.html',
})
export class BecomeAHostPage {
  private readonly store = inject(HostsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow('live/hosts/become-a-host', STEPS);

  constructor() {
    describePage(() => ({
      title: 'Become a host',
      description: 'Tell us what you would sell, and how you talk about it.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('become-a-host', this.flow.answers(), this.userId()),
    );
  }
}
