import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Certificate,
  CertificateStatus,
  certificateTitle,
} from '@marketplace/entities/certificate/model';
import {
  CertificateHighlight,
  CertificateInspector,
  CertificateLabel,
  CertificateTitlePipe,
} from '@marketplace/entities/certificate/ui';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { GreenClaimsStore } from '@marketplace/sustainability/green-claims/data-access';
import { EnvironmentalClaimPageFacts } from '../environmental-claim-page-facts/environmental-claim-page-facts';
import { EnvironmentalClaimPageStory } from '../environmental-claim-page-story/environmental-claim-page-story';

/** The wording, the evidence and until when it holds. */
@Component({
  selector: 'sustainability-environmental-claim-page',
  imports: [
    ActionsMenu,
    Alert,
    CertificateHighlight,
    CertificateInspector,
    CertificateLabel,
    CertificateTitlePipe,
    EnvironmentalClaimPageFacts,
    EnvironmentalClaimPageStory,
    ListingCollection,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './environmental-claim-page.html',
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
export class EnvironmentalClaimPage {
  private readonly store = inject(GreenClaimsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('sustainability.green-claims.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly certificate = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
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
  protected readonly steps = computed(() =>
    this.certificate.hasValue() &&
    this.permissions.can('sustainability.green-claims.manage')
      ? this.store.steps(this.certificate.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const certificate = this.certificate.hasValue()
        ? this.certificate.value()
        : undefined;
      return {
        title: certificate
          ? certificateTitle(certificate)
          : 'Environmental claim',
        description: 'The wording, the evidence and until when it holds.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: CertificateStatus): Promise<void> {
    const certificate = this.certificate.value();
    if (!certificate) return;
    await this.moving.run(async () =>
      this.certificate.set(await this.store.move(certificate, status)),
    );
  }
  protected async save(changes: Partial<Certificate>): Promise<void> {
    const certificate = this.certificate.value();
    if (!certificate) return;
    await this.saving.run(async () =>
      this.certificate.set(await this.store.change(certificate.id, changes)),
    );
  }
}
