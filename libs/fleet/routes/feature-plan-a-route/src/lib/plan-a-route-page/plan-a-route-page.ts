import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { RoutesStore } from '@marketplace/fleet/routes/data-access';
import { STEPS } from '../plan-a-route-steps';
import { routeDraftFrom } from '../route-draft';

/** A short name helps everybody find it. */
@Component({
  selector: 'fleet-plan-a-route-page',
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
  templateUrl: './plan-a-route-page.html',
})
export class PlanARoutePage {
  private readonly store = inject(RoutesStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow('fleet/routes/plan-a-route', STEPS);
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Plan a route',
      description: 'A short name helps everybody find it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = routeDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
