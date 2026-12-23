import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/projects/home/data-access';
import { STEPS } from '../archive-projects-steps';

/** Clear finished work out of the daily view. */
@Component({
  selector: 'projects-archive-projects-page',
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
  templateUrl: './archive-projects-page.html',
})
export class ArchiveProjectsPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'projects/home/archive-projects',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Archive projects',
      description: 'Clear finished work out of the daily view.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('archive-projects', this.flow.answers()),
    );
  }
}
