import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Certificate,
  certificateTitle,
} from '@marketplace/entities/certificate/model';
import {
  CertificateHighlight,
  CertificateInspector,
  CertificateLabel,
  CertificateTile,
  CertificateTitlePipe,
} from '@marketplace/entities/certificate/ui';
import { TaxExemptionsStore } from '@marketplace/organization/tax-exemptions/data-access';
import { ExemptionCertificatePageFacts } from '../exemption-certificate-page-facts/exemption-certificate-page-facts';
import { ExemptionCertificatePageStory } from '../exemption-certificate-page-story/exemption-certificate-page-story';

/** What it covers and whether it was accepted. */
@Component({
  selector: 'organization-exemption-certificate-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CertificateHighlight,
    CertificateInspector,
    CertificateLabel,
    CertificateTile,
    CertificateTitlePipe,
    Each,
    ExemptionCertificatePageFacts,
    ExemptionCertificatePageStory,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './exemption-certificate-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ExemptionCertificatePage {
  private readonly store = inject(TaxExemptionsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly certificate = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const certificate = this.certificate.hasValue()
      ? this.certificate.value()
      : undefined;
    return [
      { label: 'Issued', at: certificate?.issuedAt },
      { label: 'Expires', at: certificate?.expiresAt },
    ];
  });

  constructor() {
    describePage(() => {
      const certificate = this.certificate.hasValue()
        ? this.certificate.value()
        : undefined;
      return {
        title: certificate
          ? certificateTitle(certificate)
          : 'Exemption certificate',
        description: 'What it covers and whether it was accepted.',
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Certificate>): Promise<void> {
    const certificate = this.certificate.value();
    if (!certificate) return;
    await this.saving.run(async () =>
      this.certificate.set(await this.store.change(certificate.id, changes)),
    );
  }
}
