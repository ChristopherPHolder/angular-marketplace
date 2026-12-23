import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { SeparationOfDutiesStore } from '@marketplace/identity/separation-of-duties/data-access';
import { businessRuleDraftFrom } from '../business-rule-draft';
import { STEPS } from '../define-a-conflict-steps';

/** Who orders should not also approve. */
@Component({
  selector: 'identity-define-a-conflict-page',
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
  templateUrl: './define-a-conflict-page.html',
})
export class DefineAConflictPage {
  private readonly store = inject(SeparationOfDutiesStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'identity/separation-of-duties/define-a-conflict',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Define a conflict',
      description: 'Who orders should not also approve.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = businessRuleDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
