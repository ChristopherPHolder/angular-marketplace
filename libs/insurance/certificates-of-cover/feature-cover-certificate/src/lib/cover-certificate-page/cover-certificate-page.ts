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
import { Permissions } from '@marketplace/core/permissions/util';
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
import { CertificatesOfCoverStore } from '@marketplace/insurance/certificates-of-cover/data-access';
import { CoverCertificatePageFacts } from '../cover-certificate-page-facts/cover-certificate-page-facts';
import { CoverCertificatePageStory } from '../cover-certificate-page-story/cover-certificate-page-story';

/** The holder, the dates and the document. */
@Component({
  selector: 'insurance-cover-certificate-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CertificateHighlight,
    CertificateInspector,
    CertificateLabel,
    CertificateTile,
    CertificateTitlePipe,
    CoverCertificatePageFacts,
    CoverCertificatePageStory,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './cover-certificate-page.html',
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
export class CoverCertificatePage {
  private readonly store = inject(CertificatesOfCoverStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('insurance.certificates-of-cover.manage'),
  );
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
          : 'Cover certificate',
        description: 'The holder, the dates and the document.',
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
