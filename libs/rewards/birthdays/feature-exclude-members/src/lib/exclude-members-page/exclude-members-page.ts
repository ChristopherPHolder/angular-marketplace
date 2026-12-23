import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BirthdaysStore } from '@marketplace/rewards/birthdays/data-access';
import { STEPS } from '../exclude-members-steps';

/** Some people would rather not be reminded. */
@Component({
  selector: 'rewards-exclude-members-page',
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
  templateUrl: './exclude-members-page.html',
})
export class ExcludeMembersPage {
  private readonly store = inject(BirthdaysStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'rewards/birthdays/exclude-members',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Exclude members',
      description: 'Some people would rather not be reminded.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('exclude-members', this.flow.answers(), this.userId()),
    );
  }
}
