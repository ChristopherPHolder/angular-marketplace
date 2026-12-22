import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { WantedStore } from '@marketplace/search/wanted/data-access';
import { STEPS } from '../post-a-wanted-ad-steps';

/** Say what you want, and let sellers come to you. */
@Component({
  selector: 'search-post-a-wanted-ad-page',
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
  templateUrl: './post-a-wanted-ad-page.html',
})
export class PostAWantedAdPage {
  private readonly store = inject(WantedStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'search/wanted/post-a-wanted-ad',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Post a wanted ad',
      description: 'Say what you want, and let sellers come to you.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'post-a-wanted-ad',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
