import { Component, inject, signal } from '@angular/core';
import { AuditsStore } from '@marketplace/compliance/audits/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../prepare-an-audit-steps';
import { taskDraftFrom } from '../task-draft';

/** Name what is checked, who prepares it, and by when. */
@Component({
  selector: 'compliance-prepare-an-audit-page',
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
  templateUrl: './prepare-an-audit-page.html',
})
export class PrepareAnAuditPage {
  private readonly store = inject(AuditsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'compliance/audits/prepare-an-audit',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Prepare an audit',
      description: 'Name what is checked, who prepares it, and by when.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = taskDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
