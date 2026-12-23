import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AudiencesStore } from '@marketplace/personalization/audiences/data-access';
import { STEPS } from '../combine-audiences-steps';

/** Join, overlap or subtract two groups. */
@Component({
  selector: 'personalization-combine-audiences-page',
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
  templateUrl: './combine-audiences-page.html',
})
export class CombineAudiencesPage {
  private readonly store = inject(AudiencesStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'personalization/audiences/combine-audiences',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Combine audiences',
      description: 'Join, overlap or subtract two groups.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('combine-audiences', this.flow.answers(), this.userId()),
    );
  }
}
