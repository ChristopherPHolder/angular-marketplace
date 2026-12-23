import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { RequestsForInformationStore } from '@marketplace/sourcing/requests-for-information/data-access';
import { formDraftFrom } from '../form-draft';
import { STEPS } from '../write-an-information-request-steps';

/** Ask what suppliers offer and can prove. */
@Component({
  selector: 'sourcing-write-an-information-request-page',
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
  templateUrl: './write-an-information-request-page.html',
})
export class WriteAnInformationRequestPage {
  private readonly store = inject(RequestsForInformationStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'sourcing/requests-for-information/write-an-information-request',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Write an information request',
      description: 'Ask what suppliers offer and can prove.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = formDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
