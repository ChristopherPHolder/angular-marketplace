import { Component, inject, input, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/trust-safety/home/data-access';
import { abuseReportDraftFrom } from '../abuse-report-draft';
import { STEPS } from '../open-a-safety-case-steps';

/** Record something you noticed yourself. */
@Component({
  selector: 'trust-safety-open-a-safety-case-page',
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
  templateUrl: './open-a-safety-case-page.html',
})
export class OpenASafetyCasePage {
  private readonly store = inject(HomeStore);
  private readonly session = inject(Session);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'trust-safety/home/open-a-safety-case',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Open a safety case',
      description: 'Record something you noticed yourself.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = abuseReportDraftFrom(this.flow.answers(), {
        listingId: this.listingId() ?? '',
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.report(draft);
      this.createdId.set(id);
    });
  }
}
