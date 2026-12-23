import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { RecruitmentStore } from '@marketplace/seller-relations/recruitment/data-access';
import { companyDraftFrom } from '../company-draft';
import { STEPS } from '../record-a-prospect-steps';

/** Note a company before someone else calls them. */
@Component({
  selector: 'seller-relations-record-a-prospect-page',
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
  templateUrl: './record-a-prospect-page.html',
})
export class RecordAProspectPage {
  private readonly store = inject(RecruitmentStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'seller-relations/recruitment/record-a-prospect',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Record a prospect',
      description: 'Note a company before someone else calls them.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = companyDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
