import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SyncJobsStore } from '@marketplace/integrations/sync-jobs/data-access';
import { STEPS } from '../replay-a-run-steps';

/** After a fix, send the same data once more. */
@Component({
  selector: 'integrations-replay-a-run-page',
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
  templateUrl: './replay-a-run-page.html',
})
export class ReplayARunPage {
  private readonly store = inject(SyncJobsStore);

  protected readonly flow = injectFormFlow(
    'integrations/sync-jobs/replay-a-run',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Replay a run',
      description: 'After a fix, send the same data once more.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('replay-a-run', this.flow.answers()),
    );
  }
}
