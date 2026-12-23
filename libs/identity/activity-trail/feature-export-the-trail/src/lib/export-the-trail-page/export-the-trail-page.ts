import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ActivityTrailStore } from '@marketplace/identity/activity-trail/data-access';
import { STEPS } from '../export-the-trail-steps';

/** Give auditors the records they ask for. */
@Component({
  selector: 'identity-export-the-trail-page',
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
  templateUrl: './export-the-trail-page.html',
})
export class ExportTheTrailPage {
  private readonly store = inject(ActivityTrailStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'identity/activity-trail/export-the-trail',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Export the trail',
      description: 'Give auditors the records they ask for.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('export-the-trail', this.flow.answers(), this.userId()),
    );
  }
}
