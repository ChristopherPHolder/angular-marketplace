import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { RisksStore } from '@marketplace/projects/risks/data-access';
import { caseDraftFrom } from '../case-draft';
import { STEPS } from '../raise-a-risk-steps';

/** Say what worries you before it happens. */
@Component({
  selector: 'projects-raise-a-risk-page',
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
  templateUrl: './raise-a-risk-page.html',
})
export class RaiseARiskPage {
  private readonly store = inject(RisksStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'projects/risks/raise-a-risk',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Raise a risk',
      description: 'Say what worries you before it happens.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = caseDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.open(draft);
      this.createdId.set(id);
    });
  }
}
