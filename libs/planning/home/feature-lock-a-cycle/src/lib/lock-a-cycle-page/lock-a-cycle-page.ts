import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/planning/home/data-access';
import { STEPS } from '../lock-a-cycle-steps';

/** Freeze the figures so buying can start. */
@Component({
  selector: 'planning-lock-a-cycle-page',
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
  templateUrl: './lock-a-cycle-page.html',
})
export class LockACyclePage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow('planning/home/lock-a-cycle', STEPS);

  constructor() {
    describePage(() => ({
      title: 'Lock a cycle',
      description: 'Freeze the figures so buying can start.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('lock-a-cycle', this.flow.answers()),
    );
  }
}
