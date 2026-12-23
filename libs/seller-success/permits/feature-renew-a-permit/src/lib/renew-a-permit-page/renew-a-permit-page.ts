import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PermitsStore } from '@marketplace/seller-success/permits/data-access';
import {
  certificateAnswers,
  certificateChangesFrom,
} from '../certificate-answers';
import { STEPS } from '../renew-a-permit-steps';

/** Send updated proof before it runs out. */
@Component({
  selector: 'seller-success-renew-a-permit-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './renew-a-permit-page.html',
  styles: `
    ds-loading-state {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class RenewAPermitPage {
  private readonly store = inject(PermitsStore);

  protected readonly id = injectRouteId();

  protected readonly certificate = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'seller-success/permits/renew-a-permit',
    STEPS,
    {
      start: () =>
        this.certificate.hasValue()
          ? certificateAnswers(this.certificate.value())
          : {},
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Renew a permit',
      description: 'Send updated proof before it runs out.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = certificateChangesFrom(this.flow.answers());
      this.certificate.set(await this.store.change(this.id(), changes));
    });
  }
}
