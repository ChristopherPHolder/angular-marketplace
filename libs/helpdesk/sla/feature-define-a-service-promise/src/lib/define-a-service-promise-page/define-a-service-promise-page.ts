import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { SlaStore } from '@marketplace/helpdesk/sla/data-access';
import { STEPS } from '../define-a-service-promise-steps';
import { policyDraftFrom } from '../policy-draft';

/** Say how soon a ticket is answered and solved. */
@Component({
  selector: 'helpdesk-define-a-service-promise-page',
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
  templateUrl: './define-a-service-promise-page.html',
})
export class DefineAServicePromisePage {
  private readonly store = inject(SlaStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'helpdesk/sla/define-a-service-promise',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Define a service promise',
      description: 'Say how soon a ticket is answered and solved.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = policyDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
