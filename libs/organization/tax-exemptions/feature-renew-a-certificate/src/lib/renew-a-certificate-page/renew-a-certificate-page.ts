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
import { TaxExemptionsStore } from '@marketplace/organization/tax-exemptions/data-access';
import {
  certificateAnswers,
  certificateChangesFrom,
} from '../certificate-answers';
import { STEPS } from '../renew-a-certificate-steps';

/** Replace an expiring certificate with the new one. */
@Component({
  selector: 'organization-renew-a-certificate-page',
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
  templateUrl: './renew-a-certificate-page.html',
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
export class RenewACertificatePage {
  private readonly store = inject(TaxExemptionsStore);

  protected readonly id = injectRouteId();

  protected readonly certificate = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'organization/tax-exemptions/renew-a-certificate',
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
      title: 'Renew a certificate',
      description: 'Replace an expiring certificate with the new one.',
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
