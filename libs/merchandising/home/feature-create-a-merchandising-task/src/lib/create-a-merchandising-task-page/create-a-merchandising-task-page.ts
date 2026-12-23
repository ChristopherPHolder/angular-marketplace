import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/merchandising/home/data-access';
import { STEPS } from '../create-a-merchandising-task-steps';

/** Note what needs fixing, so it isn’t forgotten over the weekend. */
@Component({
  selector: 'merchandising-create-a-merchandising-task-page',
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
  templateUrl: './create-a-merchandising-task-page.html',
})
export class CreateAMerchandisingTaskPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'merchandising/home/create-a-merchandising-task',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Create a merchandising task',
      description:
        'Note what needs fixing, so it isn’t forgotten over the weekend.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'create-a-merchandising-task',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
