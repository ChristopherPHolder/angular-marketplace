import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TerritoriesStore } from '@marketplace/quoting/territories/data-access';
import { STEPS } from '../reassign-accounts-steps';

/** Pass accounts from one person to another. */
@Component({
  selector: 'quoting-reassign-accounts-page',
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
  templateUrl: './reassign-accounts-page.html',
})
export class ReassignAccountsPage {
  private readonly store = inject(TerritoriesStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'quoting/territories/reassign-accounts',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reassign accounts',
      description: 'Pass accounts from one person to another.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('reassign-accounts', this.flow.answers(), this.userId()),
    );
  }
}
