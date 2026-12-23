import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/reporting/home/data-access';
import { STEPS } from '../organise-folders-steps';

/** Put related reports where people look for them. */
@Component({
  selector: 'reporting-organise-folders-page',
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
  templateUrl: './organise-folders-page.html',
})
export class OrganiseFoldersPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'reporting/home/organise-folders',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Organise folders',
      description: 'Put related reports where people look for them.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('organise-folders', this.flow.answers(), this.userId()),
    );
  }
}
