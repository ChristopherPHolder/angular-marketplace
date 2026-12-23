import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { AudiencesStore } from '@marketplace/personalization/audiences/data-access';
import { STEPS } from '../define-an-audience-steps';
import { segmentDraftFrom } from '../segment-draft';

/** Describe who belongs, in conditions. */
@Component({
  selector: 'personalization-define-an-audience-page',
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
  templateUrl: './define-an-audience-page.html',
})
export class DefineAnAudiencePage {
  private readonly store = inject(AudiencesStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'personalization/audiences/define-an-audience',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Define an audience',
      description: 'Describe who belongs, in conditions.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = segmentDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
